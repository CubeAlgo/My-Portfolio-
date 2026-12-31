import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/ibm-plex-mono/400.css';
import './globals.css';
import { Footer } from './components/contact';
import { Navigation } from './components/navigation';
import { RouteContinuity } from './components/route-continuity';
import { portfolio } from './content';

export const metadata: Metadata = {
  title: { default: 'Avneet Prakash', template: '%s | Avneet Prakash' },
  description: portfolio.descriptor,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body id="top">
        <a className="skip-link micro" href="#main-content">Skip to content</a>
        <Navigation />
        {children}
        <RouteContinuity />
        <Footer />
      </body>
    </html>
  );
}
