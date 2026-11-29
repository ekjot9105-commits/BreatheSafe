/**
 * @fileoverview Unit tests for the AQI calculator and breakpoint classification.
 */

import { describe, it, expect } from 'vitest';
import {
  getAqiSeverity,
  getAqiLabel,
  getAqiColor,
  getAqiTextColor,
  getHealthRecommendation,
} from '@/modules/air-quality/domain/aqi-calculator';

describe('aqi-calculator', () => {
  it('correctly maps 0-50 to good severity', () => {
    expect(getAqiSeverity(0)).toBe('good');
    expect(getAqiSeverity(25)).toBe('good');
    expect(getAqiSeverity(50)).toBe('good');
    expect(getAqiLabel('good')).toBe('Good');
  });

  it('correctly maps 51-100 to moderate severity', () => {
    expect(getAqiSeverity(51)).toBe('moderate');
    expect(getAqiSeverity(75)).toBe('moderate');
    expect(getAqiSeverity(100)).toBe('moderate');
    expect(getAqiLabel('moderate')).toBe('Moderate');
  });

  it('correctly maps 101-150 to unhealthy-sensitive severity', () => {
    expect(getAqiSeverity(101)).toBe('unhealthy-sensitive');
    expect(getAqiSeverity(150)).toBe('unhealthy-sensitive');
    expect(getAqiLabel('unhealthy-sensitive')).toBe('Unhealthy for Sensitive Groups');
  });

  it('correctly maps 151-200 to unhealthy severity', () => {
    expect(getAqiSeverity(151)).toBe('unhealthy');
    expect(getAqiSeverity(200)).toBe('unhealthy');
    expect(getAqiLabel('unhealthy')).toBe('Unhealthy');
  });

  it('correctly maps 201-300 to very-unhealthy severity', () => {
    expect(getAqiSeverity(201)).toBe('very-unhealthy');
    expect(getAqiSeverity(300)).toBe('very-unhealthy');
    expect(getAqiLabel('very-unhealthy')).toBe('Very Unhealthy');
  });

  it('correctly maps 301+ to hazardous severity', () => {
    expect(getAqiSeverity(301)).toBe('hazardous');
    expect(getAqiSeverity(500)).toBe('hazardous');
    expect(getAqiSeverity(501)).toBe('hazardous');
    expect(getAqiSeverity(999)).toBe('hazardous');
    expect(getAqiLabel('hazardous')).toBe('Hazardous');
  });

  it('handles negative or invalid numbers safely', () => {
    expect(getAqiSeverity(-10)).toBe('good');
    expect(
      getAqiLabel(
        'unknown' as unknown as import('@/modules/air-quality/domain/entities').AqiSeverity,
      ),
    ).toBe('Unknown');
    expect(
      getAqiColor(
        'unknown' as unknown as import('@/modules/air-quality/domain/entities').AqiSeverity,
      ),
    ).toBe('bg-gray-500');
    expect(
      getAqiTextColor(
        'unknown' as unknown as import('@/modules/air-quality/domain/entities').AqiSeverity,
      ),
    ).toBe('text-gray-700');
    expect(
      getAqiLabel(
        'unknown' as unknown as import('@/modules/air-quality/domain/entities').AqiSeverity,
      ),
    ).toBe('Unknown');
    expect(
      getAqiColor(
        'unknown' as unknown as import('@/modules/air-quality/domain/entities').AqiSeverity,
      ),
    ).toBe('bg-gray-500');
    expect(
      getAqiTextColor(
        'unknown' as unknown as import('@/modules/air-quality/domain/entities').AqiSeverity,
      ),
    ).toBe('text-gray-700');
  });

  it('returns valid Tailwind background colors for all tiers', () => {
    expect(getAqiColor('good')).toContain('bg-');
    expect(getAqiColor('hazardous')).toContain('bg-');
  });

  it('returns valid text colors for all tiers', () => {
    expect(getAqiTextColor('good')).toContain('text-');
    expect(getAqiTextColor('hazardous')).toContain('text-');
  });

  it('provides specific actionable health recommendations', () => {
    const goodAdvice = getHealthRecommendation(20);
    expect(goodAdvice).toContain('great');

    const hazardousAdvice = getHealthRecommendation(450);
    expect(hazardousAdvice).toContain('Emergency');
  });
});
