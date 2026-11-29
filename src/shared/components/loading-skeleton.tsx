/**
 * @fileoverview Accessible loading skeleton component for UI state transitions.
 */

import React from 'react';

/** Props for the LoadingSkeleton component. */
export interface LoadingSkeletonProps {
  readonly lines?: number;
  readonly className?: string;
}

/**
 * Renders an animated placeholder loading skeleton compliant with screen readers.
 */
export function LoadingSkeleton({
  lines = 3,
  className = '',
}: LoadingSkeletonProps): React.JSX.Element {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading content..."
      className={`space-y-3 ${className}`}
    >
      {Array.from({ length: lines }).map((_, idx) => (
        <div
          key={`skeleton-line-${idx}`}
          className="h-5 animate-pulse rounded bg-[var(--color-muted)]"
          style={{ width: `${Math.max(40, 100 - idx * 15)}%` }}
        />
      ))}
      <span className="sr-only">Loading content...</span>
    </div>
  );
}
