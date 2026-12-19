import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Manrope, Cairo } from 'next/font/google';
import { SITE_URL } from '@/lib/site';
import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/layout.css';
import '@/styles/hero.css';
import '@/styles/sections.css';
import '@/styles/pages.css';
import '@/styles/forms.css';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

// Arabic typeface. To change it, swap the import and this block (any Google Arabic font works).
// The Latin subset keeps brand names and emails inside Arabic text in the same typeface.
const arabic = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-arabic',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'EVOLV Software Studio',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#15171B',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${manrope.variable} ${arabic.variable}`}>
      <body>{children}</body>
    </html>
  );
}
