import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, it, vi } from 'vitest';

import { server, TestWrapper } from '@/shared/tests';

import { API_ERRORS } from '../../../messages/en/api-errors.json';
import { SHARED_WISHLIST as labels } from '../../../messages/en/shared-wishlist.json';
import { ReservationState } from './model';
import { SharedWishlistPage } from './shared-wishlist-page';

vi.mock('@/i18n/navigation', () => ({
  usePathname: () => '/shared/birthday',
  useRouter: () => ({ replace: vi.fn() }),
}));

const listUrl = 'http://localhost:3000/api/auth/shared/wishlist/birthday';
const reservationUrl = `${listUrl}/wishes/camera/reservation`;

const wishlist = (reservation?: ReservationState) => ({
  list: { name: 'Birthday gifts' },
  author: { name: 'Sam' },
  cards: [{ id: 'camera', title: 'Camera', reservation }],
});

const renderPage = () => render(<SharedWishlistPage token="birthday" />, { wrapper: TestWrapper });

const renderAvailableGift = ({ conflict = false } = {}) => {
  const user = userEvent.setup();
  let reservation = ReservationState.AVAILABLE;

  const updateReservation = (state: ReservationState) => {
    reservation = state;

    return state === ReservationState.RESERVED
      ? HttpResponse.json({ code: 'ALREADY_RESERVED' }, { status: 409 })
      : HttpResponse.json({ reservation });
  };

  const result = conflict ? ReservationState.RESERVED : ReservationState.RESERVED_BY_YOU;
  server.use(
    http.get(listUrl, () => HttpResponse.json(wishlist(reservation))),
    http.post(`${listUrl}/guest`, () => new HttpResponse(null, { status: 204 })),
    http.put(reservationUrl, () => updateReservation(result)),
    http.delete(reservationUrl, () => updateReservation(ReservationState.AVAILABLE)),
  );
  renderPage();

  return user;
};

describe('SharedWishlistPage', () => {
  it('lets a guest reserve a gift and cancel the reservation', async () => {
    const user = renderAvailableGift();

    await user.click(await screen.findByRole('button', { name: labels.BUTTON_RESERVE }));
    expect(await screen.findByText(labels.RESERVED_BY_YOU)).toBeVisible();

    await user.click(screen.getByRole('button', { name: labels.BUTTON_CANCEL_RESERVATION }));
    expect(await screen.findByRole('button', { name: labels.BUTTON_RESERVE })).toBeVisible();
  });

  it('shows when another guest reserved the gift first', async () => {
    const user = renderAvailableGift({ conflict: true });

    await user.click(await screen.findByRole('button', { name: labels.BUTTON_RESERVE }));

    expect(await screen.findByRole('alert')).toHaveTextContent(API_ERRORS.ALREADY_RESERVED);
    expect(await screen.findByRole('status')).toHaveTextContent(labels.RESERVED);
    expect(within(screen.getByRole('article')).queryByRole('button')).not.toBeInTheDocument();
  });

  it('hides reservation controls when reservations are disabled', async () => {
    server.use(http.get(listUrl, () => HttpResponse.json(wishlist())));
    renderPage();

    const card = within(await screen.findByRole('article'));
    expect(card.queryByRole('button')).not.toBeInTheDocument();
    expect(card.queryByRole('status')).not.toBeInTheDocument();
    expect(screen.queryByText(labels.RESERVATION_HELP)).not.toBeInTheDocument();
  });

  it('shows an unavailable link message for a missing list', async () => {
    server.use(http.get(listUrl, () => new HttpResponse(null, { status: 404 })));
    renderPage();

    expect(await screen.findByRole('heading', { name: labels.UNAVAILABLE_TITLE })).toBeVisible();
    expect(screen.queryByRole('article')).not.toBeInTheDocument();
  });
});
