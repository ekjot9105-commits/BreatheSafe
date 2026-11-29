/**
 * @fileoverview Unit test for the accessible AqiGauge component.
 * Verifies role="meter" ARIA attributes, labels, and severity styling.
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { AqiGauge } from '@/modules/air-quality/presentation/components/aqi-gauge';

describe('AqiGauge Component', () => {
  it('renders location name and numerical AQI', () => {
    render(<AqiGauge aqi={180} severity="unhealthy" location="New Delhi" />);
    expect(screen.getByText('New Delhi')).toBeInTheDocument();
    expect(screen.getByText('180')).toBeInTheDocument();
    expect(screen.getByText('Unhealthy')).toBeInTheDocument();
  });

  it('provides accessible role="meter" with proper ARIA min/max/now attributes', () => {
    render(<AqiGauge aqi={45} severity="good" location="Tokyo" />);
    const meter = screen.getByRole('meter');
    expect(meter).toBeInTheDocument();
    expect(meter).toHaveAttribute('aria-valuemin', '0');
    expect(meter).toHaveAttribute('aria-valuemax', '500');
    expect(meter).toHaveAttribute('aria-valuenow', '45');
    expect(meter).toHaveAttribute('aria-label', 'AQI is 45, classified as Good');
  });

  it('renders region container with accessible label', () => {
    render(<AqiGauge aqi={320} severity="hazardous" location="Lahore" />);
    const region = screen.getByRole('region', { name: /air quality index for lahore/i });
    expect(region).toBeInTheDocument();
  });
});
