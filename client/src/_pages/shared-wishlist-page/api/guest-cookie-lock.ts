const GUEST_COOKIE_LOCK = 'wishly-guest-cookie';

let pendingGuestPreparation: Promise<unknown> = Promise.resolve();

export const prepareGuestWithLock = (prepareGuest: () => Promise<unknown>) => {
  if (navigator.locks) return navigator.locks.request(GUEST_COOKIE_LOCK, prepareGuest);

  // Keep this tab's requests in order even if a previous request fails.
  pendingGuestPreparation = pendingGuestPreparation.catch(() => undefined).then(prepareGuest);

  return pendingGuestPreparation;
};
