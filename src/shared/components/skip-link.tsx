/**
 * @fileoverview Skip link component for keyboard navigation accessibility.
 * Renders a visually hidden anchor that becomes visible on focus,
 * allowing keyboard users to skip directly to the main content area.
 */
'use client';

import React from 'react';

/** Target element ID for the skip link destination */
const SKIP_LINK_TARGET = '#main-content';

/** Visible text displayed in the skip link */
const SKIP_LINK_TEXT = 'Skip to main content';

/**
 * Accessible skip link that allows keyboard users to bypass navigation.
 *
 * @returns A visually hidden anchor that appears on focus
 * @example
 * ```tsx
 * <SkipLink />
 * <Navbar />
 * <main id="main-content">...</main>
 * ```
 */
export function SkipLink(): React.JSX.Element {
  return (
    <a className="skip-link" href={SKIP_LINK_TARGET}>
      {SKIP_LINK_TEXT}
    </a>
  );
}
