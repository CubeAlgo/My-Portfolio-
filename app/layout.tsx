import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/ibm-plex-mono/400.css';
import './globals.css';
import { portfolio } from './content';

export const metadata: Metadata = {
  title: 'Avneet Prakash',
  description: portfolio.descriptor,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
