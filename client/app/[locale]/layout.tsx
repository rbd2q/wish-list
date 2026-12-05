import '../../styles/globals.css';
import 'react-toastify/dist/ReactToastify.css';
import 'react-phone-number-input/style.css';

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getMessages } from 'next-intl/server';

import { ToastContainer } from '@/shared/ui/toast';

import { IntlUiProvider } from './scoped-intl-provider';

const inter = Inter({ subsets: ['latin', 'cyrillic'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  title: {
    default: 'Wishly',
    template: '%s | Wishly',
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

const RootLayout = async ({ children }: RootLayoutProps) => {
  const [locale, { COMMON }] = await Promise.all([getLocale(), getMessages()]);

  return (
    <html lang={locale} className={inter.variable}>
      <body>
        <NextIntlClientProvider locale={locale} messages={{ COMMON }}>
          <IntlUiProvider>
            {children}
            <ToastContainer />
          </IntlUiProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
};

export default RootLayout;
