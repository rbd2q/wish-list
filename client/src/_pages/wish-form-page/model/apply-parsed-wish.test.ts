import { act, renderHook } from '@testing-library/react';
import { useForm } from 'react-hook-form';
import { describe, expect, it } from 'vitest';

import { CurrencyEnum } from '@/shared/lib/currency';

import { applyParsedWish } from './apply-parsed-wish';
import type { WishFormValues } from './schema';

const createForm = () => {
  const { result } = renderHook(() =>
    useForm<WishFormValues>({
      defaultValues: { price: '', primaryCurrency: CurrencyEnum.USD, photos: [], url: 'https://shop.example/camera' },
    }),
  );

  return result.current;
};

describe('applyParsedWish', () => {
  it('fills in the currency even when the price is zero', () => {
    const form = createForm();

    act(() => {
      applyParsedWish(form, form.getValues(), { title: 'Camera', price: 0, primaryCurrency: CurrencyEnum.BYN });
    });

    expect(form.getValues('price')).toBe('0');
    expect(form.getValues('primaryCurrency')).toBe(CurrencyEnum.BYN);
  });

  it('uses the product image as the cover when there are no photos', () => {
    const form = createForm();
    const imageUrl = 'https://shop.example/camera.webp';

    act(() => {
      applyParsedWish(form, form.getValues(), { title: 'Camera', imageUrl });
    });

    expect(form.getValues('photos')[0]?.src).toBe(imageUrl);
  });

  it('keeps the product link and leaves photos empty when the parser returns unusable URLs', () => {
    const form = createForm();
    const before = form.getValues();

    act(() => {
      applyParsedWish(form, before, { title: 'Camera', url: '', imageUrl: 'blob:expired' });
    });

    expect(form.getValues('url')).toBe(before.url);
    expect(form.getValues('photos')).toEqual([]);
  });
});
