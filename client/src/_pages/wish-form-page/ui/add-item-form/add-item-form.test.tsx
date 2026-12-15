import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, it, vi } from 'vitest';

import { type WishListItemType, WishPriority } from '@/entities/wish';
import { CurrencyEnum } from '@/shared/lib/currency';
import { server, TestWrapper } from '@/shared/tests';

import messages from '../../../../../messages/en/wishes.json';
import { AddItemForm } from './add-item-form';

const photoUrl = 'https://shop.example/camera.webp';
const wish: WishListItemType = {
  id: 'camera',
  title: 'Camera',
  prices: { USD: 100 },
  primaryCurrency: CurrencyEnum.USD,
  imageUrls: [photoUrl],
  priority: WishPriority.MEDIUM,
  isHidden: false,
  userId: 'owner',
  isCompleted: false,
  date: new Date('2026-01-01'),
};

const renderForm = (item?: WishListItemType) => {
  const user = userEvent.setup();
  const onBack = vi.fn();
  server.use(http.get('/api/collections', () => HttpResponse.json([])));

  render(<AddItemForm onBack={onBack} preferredCurrency={CurrencyEnum.USD} wish={item} />, { wrapper: TestWrapper });

  return {
    user,
    onBack,
    title: screen.getByRole('textbox', { name: /^Title/ }),
    price: screen.getByLabelText('Price'),
    save: screen.getByRole('button', { name: item ? 'Save changes' : 'Add wish' }),
  };
};

describe('AddItemForm', () => {
  it('fills in the price without replacing the entered title', async () => {
    server.use(http.post('/api/wish/parse', () => HttpResponse.json({ title: 'Camera', price: 100 })));
    const { user, title, price } = renderForm();

    await user.type(title, 'My camera');
    await user.type(screen.getByLabelText('Product link'), 'https://shop.example/camera');
    await user.click(screen.getByRole('button', { name: 'Autofill from link' }));

    await waitFor(() => expect(price).toHaveValue('100'));
    expect(title).toHaveValue('My camera');
  });

  it('creates a wish with a photo URL and goes back', async () => {
    let payload: unknown;
    server.use(
      http.post('/api/wish/create', async ({ request }) => {
        payload = await request.json();

        return HttpResponse.json(wish);
      }),
    );
    const { user, title, save, onBack } = renderForm();

    await user.type(title, 'Camera');
    await user.type(screen.getByLabelText('Or add an image URL'), photoUrl);
    await user.click(screen.getByRole('button', { name: 'Add image' }));
    await user.click(save);

    await waitFor(() => expect(onBack).toHaveBeenCalledOnce());
    expect(payload).toMatchObject({ title: 'Camera', imageUrls: [photoUrl] });
  });

  it('sends null when the price is cleared', async () => {
    let payload: unknown;
    server.use(
      http.patch('/api/wish/camera', async ({ request }) => {
        payload = await request.json();

        return HttpResponse.json(wish);
      }),
    );
    const { user, price, save } = renderForm(wish);

    expect(price).toHaveValue('100');
    await user.clear(price);
    await user.click(save);

    await waitFor(() => expect(payload).toMatchObject({ price: null }));
  });

  it('keeps the entered title when saving fails', async () => {
    const create = vi.fn(() => new HttpResponse(null, { status: 500 }));
    server.use(http.post('/api/wish/create', create));
    const { user, title, save, onBack } = renderForm();

    await user.type(title, 'Camera');
    await user.click(save);

    expect(await screen.findByText(messages.WISH_FORM.SAVE_FAILED)).toBeInTheDocument();
    expect(create).toHaveBeenCalledOnce();
    expect(onBack).not.toHaveBeenCalled();
    expect(title).toHaveValue('Camera');
  });
});
