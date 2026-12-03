import { useMutation, useQueryClient } from '@tanstack/react-query';

import { getApiErrorMessage, useApi } from '@/shared/api';

import { ReservationAction } from '../model';
import { getSharedWishlistEndpoint } from './endpoint';
import { prepareGuestWithLock } from './guest-cookie-lock';
import { SHARED_WISHLIST_QUERY_KEYS } from './query-keys';

export const useChangeReservation = (token: string, wishId: string) => {
  const api = useApi();
  const queryClient = useQueryClient();

  const { mutate, isPending, error, variables } = useMutation({
    mutationFn: async (action: ReservationAction) => {
      const endpoint = getSharedWishlistEndpoint(token);
      const reservationEndpoint = `${endpoint}/wishes/${encodeURIComponent(wishId)}/reservation`;

      if (action === ReservationAction.CANCEL) {
        await api.delete(reservationEndpoint);

        return;
      }

      // Finish the cookie response before writing the reservation, even when two tabs start together.
      await prepareGuestWithLock(() => api.post(`${endpoint}/guest`));
      await api.put(reservationEndpoint);
    },
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: SHARED_WISHLIST_QUERY_KEYS.detail(token) });
    },
  });

  const failureMessage =
    variables === ReservationAction.CANCEL
      ? 'Could not confirm the cancellation request.'
      : 'Could not confirm the reservation request.';
  const errorMessage = error ? getApiErrorMessage(error, failureMessage) : undefined;

  return { mutate, isPending, errorMessage };
};
