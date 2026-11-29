/**
 * @fileoverview Accessible footer component.
 */

import React from 'react';
import { Wind } from 'lucide-react';
import { APP_NAME } from '@/shared/constants/app';

/**
 * Standard semantic footer with real attribution and accessibility semantics.
 */
export function Footer(): React.JSX.Element {
  return (
    <footer className="mt-16 border-t border-[var(--color-border)] bg-[var(--color-card)] py-8 text-center text-sm text-[var(--color-muted-foreground)]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row">
        <div className="flex items-center gap-2 font-medium text-[var(--color-card-foreground)]">
          <Wind className="h-5 w-5 text-[var(--color-primary)]" aria-hidden="true" />
          <span>{APP_NAME}</span>
        </div>
        <p>
          Powered by Google Gemini 2.0 Flash AI &amp; World Air Quality Index (WAQI).
        </p>
        <p>&copy; {new Date().getFullYear()} BreatheSafe. Open for communities.</p>
      </div>
    </footer>
  );
}
