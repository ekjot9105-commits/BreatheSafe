/**
 * @fileoverview Accessible 404 Not Found page.
 */

import React from 'react';
import Link from 'next/link';
import { Home } from 'lucide-react';
import { ROUTES } from '@/shared/constants/app';

export default function NotFound(): React.JSX.Element {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 py-16 text-center">
      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
        404 — Not Found
      </span>
      <h1 className="mt-4 text-3xl font-extrabold text-[var(--color-card-foreground)]">
        Page Not Found
      </h1>
      <p className="mt-2 text-sm text-[var(--color-muted-foreground)]">
        The air quality resource or page you requested could not be located.
      </p>
      <Link
        href={ROUTES.HOME}
        className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-bold text-white shadow transition hover:opacity-90"
      >
        <Home className="h-4 w-4" aria-hidden="true" />
        <span>Return to Dashboard</span>
      </Link>
    </div>
  );
}
