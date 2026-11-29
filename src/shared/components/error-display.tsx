/**
 * @fileoverview Accessible error display component with action retry support.
 */

import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

/** Props for the ErrorDisplay component. */
export interface ErrorDisplayProps {
  readonly message: string;
  readonly onRetry?: () => void;
  readonly className?: string;
}

/**
 * Renders an accessible alert notification with optional retry action.
 */
export function ErrorDisplay({
  message,
  onRetry,
  className = '',
}: ErrorDisplayProps): React.JSX.Element {
  return (
    <div
      role="alert"
      className={`flex flex-col items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-6 text-center text-red-900 dark:border-red-900/50 dark:bg-red-950/20 dark:text-red-200 ${className}`}
    >
      <AlertCircle className="h-8 w-8 text-red-500" aria-hidden="true" />
      <p className="font-medium text-sm sm:text-base">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          <span>Retry</span>
        </button>
      )}
    </div>
  );
}
