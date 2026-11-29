/**
 * @fileoverview Unit test for the CommunityHub clean-air pledge and collective action component.
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { CommunityHub } from '@/modules/impact/presentation/components/community-hub';

describe('CommunityHub Component', () => {
  it('renders neighborhood heading and initial pledge count', () => {
    render(<CommunityHub />);
    expect(
      screen.getByRole('heading', { name: /neighborhood smog mitigation hub/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('142')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /join clean air community/i })).toBeInTheDocument();
  });

  it('increments pledge counter and changes state when pledge button is clicked', () => {
    render(<CommunityHub />);
    const button = screen.getByRole('button', { name: /join clean air community/i });
    fireEvent.click(button);

    expect(screen.getByText('143')).toBeInTheDocument();
    expect(screen.getByText(/pledged clean air ally!/i)).toBeInTheDocument();
    expect(button).toBeDisabled();
  });
});
