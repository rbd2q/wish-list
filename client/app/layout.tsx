import '../styles/globals.css';
import 'react-toastify/dist/ReactToastify.css';
import 'react-phone-number-input/style.css';

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

import { ToastContainer } from '@/shared/ui/toast';

const inter = Inter({ subsets: ['latin', 'cyrillic'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  title: {
    default: 'Wishly',
    template: '%s | Wishly',
  },
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        {children}
        <ToastContainer />
      </body>
    </html>
  );
};

export default RootLayout;
