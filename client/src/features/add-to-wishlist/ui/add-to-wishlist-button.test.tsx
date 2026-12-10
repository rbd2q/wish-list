import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { NextIntlClientProvider } from 'next-intl';
import { ToastContainer } from 'react-toastify';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { type WishListItemType, WishPriority } from '@/entities/wish';
import { CurrencyEnum } from '@/shared/lib/currency';
import { server } from '@/shared/tests';

import messages from '../../../../messages/en/wishes.json';
import { AddToWishlistButton } from './add-to-wishlist-button';

const wish: WishListItemType = {
  id: 'my-copy',
  sourceWishId: 'catalog-wish',
  title: 'Camera',
  prices: { USD: 100 },
  primaryCurrency: CurrencyEnum.USD,
  imageUrls: [],
  priority: WishPriority.MEDIUM,
  isHidden: false,
  userId: 'user-1',
  isCompleted: false,
  date: new Date('2026-01-01T00:00:00Z'),
};

let queryClient: QueryClient;

beforeEach(() => {
  queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
});

afterEach(() => {
  queryClient.clear();
});

const renderButton = () => {
  const user = userEvent.setup();

  render(
    <NextIntlClientProvider locale="en" messages={{ ...messages, API_ERRORS: {} }}>
      <QueryClientProvider client={queryClient}>
        <AddToWishlistButton wish={{ id: 'catalog-wish' }} />
        <ToastContainer autoClose={false} />
      </QueryClientProvider>
    </NextIntlClientProvider>,
  );

  return user;
};

describe('AddToWishlistButton', () => {
  it('adds a wish to the wishlist', async () => {
    let wishlist: WishListItemType[] = [];
    server.use(
      http.get('http://localhost:3000/api/wish', () => HttpResponse.json(wishlist)),
      http.post('http://localhost:3000/api/wish/catalog-wish/copy', () => {
        wishlist = [wish];

        return HttpResponse.json(wish);
      }),
    );
    const user = renderButton();
    const button = screen.getByRole('button', { name: 'Add to my wishlist' });

    await waitFor(() => expect(button).toBeEnabled());
    await user.click(button);

    expect(await screen.findByRole('button', { name: 'Added to wishlist' })).toBeDisabled();
  });

  it('shows when the wish is already in the wishlist', async () => {
    server.use(http.get('http://localhost:3000/api/wish', () => HttpResponse.json([wish])));
    renderButton();

    expect(await screen.findByRole('button', { name: 'Added to wishlist' })).toBeDisabled();
  });

  it('shows an error when the wish cannot be added', async () => {
    server.use(
      http.get('http://localhost:3000/api/wish', () => HttpResponse.json([])),
      http.post('http://localhost:3000/api/wish/catalog-wish/copy', () => new HttpResponse(null, { status: 500 })),
    );
    const user = renderButton();
    const button = screen.getByRole('button', { name: 'Add to my wishlist' });

    await waitFor(() => expect(button).toBeEnabled());
    await user.click(button);

    expect(await screen.findByText(messages.WISH.ADD_FAILED)).toBeInTheDocument();
  });
});
