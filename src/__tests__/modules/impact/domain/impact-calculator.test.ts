/**
 * @fileoverview Unit tests for environmental impact and carbon savings calculation.
 */

import { describe, it, expect } from 'vitest';
import {
  calculateCarbonSaved,
  calculateHealthBenefit,
  calculateOverallImpact,
  CARBON_SAVINGS_PER_DAY,
} from '@/modules/impact/domain/impact-calculator';

describe('impact-calculator', () => {
  it('calculates carbon saved based on action and timeframe', () => {
    const result = calculateCarbonSaved('use_public_transit', 10);
    expect(result.actionName).toBe('use_public_transit');
    expect(result.timeframeDays).toBe(10);
    const savingsPerDay = CARBON_SAVINGS_PER_DAY.use_public_transit ?? 2.6;
    expect(result.kgCo2Saved).toBe(parseFloat((savingsPerDay * 10).toFixed(2)));
  });

  it('falls back to baseline if action is unknown', () => {
    const result = calculateCarbonSaved('unknown_action', 5);
    expect(result.kgCo2Saved).toBe(5);
  });

  it('calculates health benefits based on ambient AQI and intervention', () => {
    const purifierBenefit = calculateHealthBenefit('use_air_purifier', 200);
    expect(purifierBenefit.aqiReduction).toBe(150);
    expect(purifierBenefit.healthScore).toBeGreaterThan(50);

    const maskBenefit = calculateHealthBenefit('wear_n95_mask', 200);
    expect(maskBenefit.aqiReduction).toBe(70);
    expect(maskBenefit.healthScore).toBe(35);
  });

  it('computes aggregated impact across multiple interventions', () => {
    const actions = [
      { actionType: 'use_public_transit', durationDays: 30 },
      { actionType: 'work_from_home', durationDays: 10 },
    ];
    const summary = calculateOverallImpact(actions);
    expect(summary.totalCo2Saved).toBeGreaterThan(100);
    expect(summary.actions).toHaveLength(2);
    expect(summary.totalHealthScore).toBe(40);
  });
});
