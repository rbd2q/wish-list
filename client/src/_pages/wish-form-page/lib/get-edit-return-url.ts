export const getEditReturnUrl = (from: string | null, origin: string) => {
  if (!from?.startsWith('/') || from.startsWith('//')) return;

  try {
    const url = new URL(from, origin);

    if (url.origin === origin && !url.pathname.startsWith('//')) return url.href;
  } catch {
    return;
  }
};
