import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { NextIntlClientProvider } from 'next-intl';
import { type PropsWithChildren, useState } from 'react';
import { ToastContainer } from 'react-toastify';

import messages from '../../../messages/en';

export const TestWrapper = ({ children }: PropsWithChildren) => {
  const [queryClient] = useState(
    () => new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: Infinity } } }),
  );

  return (
    <NextIntlClientProvider locale="en" messages={messages}>
      <QueryClientProvider client={queryClient}>
        {children}
        <ToastContainer autoClose={false} />
      </QueryClientProvider>
    </NextIntlClientProvider>
  );
};
