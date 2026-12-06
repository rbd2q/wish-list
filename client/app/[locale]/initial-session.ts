import 'server-only';

import { cookies } from 'next/headers';

const SESSION_BOOTSTRAP_URL = 'http://localhost:8000/api/auth/bootstrap';
const SESSION_BOOTSTRAP_TIMEOUT_MS = 2000;
const SESSION_COOKIE_NAMES = ['wish_access', 'wish_refresh'];

export const getInitialSessionUserId = async (): Promise<string | null | undefined> => {
  const cookieStore = await cookies();
  const sessionCookies = SESSION_COOKIE_NAMES.flatMap((name) => {
    const cookie = cookieStore.get(name);

    return cookie ? [`${cookie.name}=${encodeURIComponent(cookie.value)}`] : [];
  });

  if (!sessionCookies.length) {
    return null;
  }

  try {
    const response = await fetch(SESSION_BOOTSTRAP_URL, {
      cache: 'no-store',
      headers: { Cookie: sessionCookies.join('; ') },
      signal: AbortSignal.timeout(SESSION_BOOTSTRAP_TIMEOUT_MS),
    });

    if (!response.ok) {
      return undefined;
    }

    const data: unknown = await response.json();

    if (!data || typeof data !== 'object' || !('userId' in data)) {
      return undefined;
    }

    return data.userId === null || typeof data.userId === 'string' ? data.userId : undefined;
  } catch {
    return undefined;
  }
};
