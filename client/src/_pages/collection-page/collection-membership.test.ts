import { act, renderHook, screen, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';

import { type WishListItemType, WishPriority } from '@/entities/wish';
import { CurrencyEnum } from '@/shared/lib/currency';
import { server, TestWrapper } from '@/shared/tests';

import messages from '../../../messages/en/collections.json';
import { useChangeMembership } from './api';
import { MembershipAction, useCollectionDetails } from './model';

const camera: WishListItemType = {
  id: 'camera',
  title: 'Camera',
  prices: { USD: 100 },
  primaryCurrency: CurrencyEnum.USD,
  imageUrls: [],
  priority: WishPriority.MEDIUM,
  isHidden: false,
  userId: 'owner',
  isCompleted: false,
  date: new Date('2026-01-01'),
};

const renderMembership = async (initialIds: string[], currentIds: string[]) => {
  let wish = { ...camera, collectionIds: currentIds };
  const patches: unknown[] = [];

  server.use(
    http.get('/api/collections/travel', () => HttpResponse.json({ id: 'travel', name: 'Travel' })),
    http.get('/api/wish', () => HttpResponse.json([{ ...camera, collectionIds: initialIds }]), { once: true }),
    http.get('/api/wish', () => HttpResponse.json([wish])),
    http.get('/api/wish/camera', () => HttpResponse.json(wish)),
    http.patch('/api/wish/camera', async ({ request }) => {
      const changes = (await request.json()) as Pick<WishListItemType, 'collectionIds'>;
      patches.push(changes);
      wish = { ...wish, ...changes };

      return HttpResponse.json(wish);
    }),
  );

  const { result } = renderHook(
    () => ({
      details: useCollectionDetails('travel'),
      membership: useChangeMembership('travel'),
    }),
    { wrapper: TestWrapper },
  );

  await waitFor(() => expect(result.current.details.wishes).toHaveLength(1));

  const changeMembership = async (action: MembershipAction) => {
    act(() => result.current.membership.mutate({ wishId: camera.id, action }));
    await waitFor(() => expect(result.current.membership.isSuccess || result.current.membership.isError).toBe(true));
  };

  return { result, patches, changeMembership };
};

describe('collection membership', () => {
  it('adds a wish without losing a collection added since the list was loaded', async () => {
    const { result, patches, changeMembership } = await renderMembership(['tech'], ['tech', 'birthday']);
    expect(result.current.details.items).toHaveLength(0);

    await changeMembership(MembershipAction.ADD);

    expect(patches).toEqual([{ collectionIds: ['tech', 'birthday', 'travel'] }]);
    expect(result.current.details.items.map(({ id }) => id)).toEqual([camera.id]);
    expect(result.current.details.total).toBe('$100.00');
  });

  it('removes only the selected collection and updates the total', async () => {
    const { result, patches, changeMembership } = await renderMembership(['travel'], ['tech', 'travel', 'birthday']);
    expect(result.current.details.total).toBe('$100.00');

    await changeMembership(MembershipAction.REMOVE);

    expect(patches).toEqual([{ collectionIds: ['tech', 'birthday'] }]);
    expect(result.current.details.items).toHaveLength(0);
    expect(result.current.details.total).toBe('$0.00');
  });

  it('does not duplicate a membership already added elsewhere', async () => {
    const { result, changeMembership } = await renderMembership([], ['tech', 'travel']);

    await changeMembership(MembershipAction.ADD);

    expect(result.current.details.items[0]?.collectionIds).toEqual(['tech', 'travel']);
  });

  it('reports a failed detail request without overwriting memberships from stale data', async () => {
    const { result, patches, changeMembership } = await renderMembership(['travel'], ['travel', 'tech']);
    server.use(http.get('/api/wish/camera', () => new HttpResponse(null, { status: 500 })));

    await changeMembership(MembershipAction.REMOVE);

    expect(await screen.findByText(messages.COLLECTION_DETAILS.MEMBERSHIP.ERROR_UPDATE)).toBeInTheDocument();
    expect(patches).toHaveLength(0);
    expect(result.current.details.items).toHaveLength(1);
  });
});
