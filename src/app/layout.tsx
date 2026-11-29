/**
 * @fileoverview Root layout component for BreatheSafe.
 * Provides accessible skip-navigation link, semantic header, main wrapper, and footer.
 */

import React from 'react';
import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SkipLink } from '@/shared/components/skip-link';
import { Navbar } from '@/shared/components/navbar';
import { Footer } from '@/shared/components/footer';
import { APP_NAME, APP_DESCRIPTION } from '@/shared/constants/app';

export const metadata: Metadata = {
  title: `${APP_NAME} — Winter Smog & Urban Air Quality Assistant`,
  description: APP_DESCRIPTION,
  keywords: [
    'smog',
    'AQI',
    'air pollution',
    'winter pollution',
    'clean air',
    'Gemini AI',
    'health',
  ],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  readonly children: React.ReactNode;
}): React.JSX.Element {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="flex min-h-full flex-col bg-[var(--color-background)] text-[var(--color-foreground)]">
        <SkipLink />
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
