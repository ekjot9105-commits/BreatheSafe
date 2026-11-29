/**
 * @fileoverview Unit test for the accessible SkipLink navigation component.
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { SkipLink } from '@/shared/components/skip-link';

describe('SkipLink Component', () => {
  it('renders skip link targeting main-content', () => {
    render(<SkipLink />);
    const link = screen.getByRole('link', { name: /skip to main content/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '#main-content');
  });

  it('has accessible skip-link class for visual hiding until focused', () => {
    render(<SkipLink />);
    const link = screen.getByRole('link', { name: /skip to main content/i });
    expect(link).toHaveClass('skip-link');
  });
});
