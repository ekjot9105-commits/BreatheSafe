/**
 * @fileoverview Global Next.js accessible error boundary page.
 */
'use client';

import React, { useEffect } from 'react';
import { ErrorDisplay } from '@/shared/components/error-display';

export default function ErrorBoundary({
  error,
  reset,
}: {
  readonly error: Error & { digest?: string };
  readonly reset: () => void;
}): React.JSX.Element {
  useEffect(() => {
    // Log unexpected runtime exception
    console.error('Unhandled application error:', error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-16">
      <ErrorDisplay
        message={error.message || 'An unexpected error occurred while loading this view.'}
        onRetry={reset}
      />
    </div>
  );
}
