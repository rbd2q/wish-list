import { createTranslator } from 'next-intl';
import { describe, expect, it } from 'vitest';

import { WishPriority } from '@/entities/wish';
import { CurrencyEnum } from '@/shared/lib/currency';

import messages from '../../../../messages/en/wishes.json';
import { createWishSchema, type WishFormValues } from './schema';

const t = createTranslator({ locale: 'en', messages, namespace: 'WISH_FORM.VALIDATION' });
const schema = createWishSchema(t);
const wish: WishFormValues = {
  title: 'Camera',
  priority: WishPriority.MEDIUM,
  price: '250',
  primaryCurrency: CurrencyEnum.USD,
  url: 'https://example.com/camera',
  photos: [{ id: 'camera-photo', src: 'https://example.com/camera.webp' }],
  description: 'A camera for travelling',
  isHidden: false,
  collectionIds: [],
};

describe('wish schema', () => {
  it('trims the title and replaces the decimal comma in the price with a dot', async () => {
    const values = await schema.validate({ ...wish, title: ' Camera ', price: '250,50' });

    expect(values).toEqual({ ...wish, title: 'Camera', price: '250.50' });
  });

  it('requires a wish title', async () => {
    await expect(schema.validate({ ...wish, title: '' })).rejects.toThrow(t('TITLE_REQUIRED'));
  });

  it('does not allow a negative price', async () => {
    await expect(schema.validate({ ...wish, price: '-10' })).rejects.toThrow(t('PRICE_INVALID'));
  });
});
