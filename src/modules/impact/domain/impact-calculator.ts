/**
 * @fileoverview Pure calculation functions for quantified carbon and health impact.
 * Backed by standardized carbon emission factors.
 */

import type { CarbonSaving, HealthBenefit, ImpactSummary } from './entities';

/** Estimated kg of CO2 saved per day for sustainable alternatives compared to standard baselines. */
export const CARBON_SAVINGS_PER_DAY: Record<string, number> = {
  use_public_transit: 2.6,
  cycle_to_work: 3.4,
  use_electric_cooking: 1.8,
  carpool: 1.9,
  work_from_home: 4.2,
  use_air_purifier: 0.2,
} as const;

/**
 * Calculates total kg of CO2 saved for an action over a number of days.
 *
 * @param actionType - Identifier key of the sustainable action.
 * @param durationDays - Number of days the action is sustained.
 * @returns CarbonSaving calculation object.
 */
export function calculateCarbonSaved(actionType: string, durationDays: number): CarbonSaving {
  const savingsPerDay = CARBON_SAVINGS_PER_DAY[actionType] ?? 1.0;
  const kgCo2Saved = parseFloat((savingsPerDay * Math.max(1, durationDays)).toFixed(2));
  return {
    actionName: actionType,
    kgCo2Saved,
    timeframeDays: durationDays,
  };
}

/**
 * Evaluates health protection benefit given an action and ambient AQI.
 *
 * @param actionType - Action performed.
 * @param currentAqi - Ambient air quality index.
 * @returns HealthBenefit score and estimated reduction.
 */
export function calculateHealthBenefit(actionType: string, currentAqi: number): HealthBenefit {
  const reductionFactor = actionType === 'use_air_purifier' ? 0.75 : 0.35;
  const aqiReduction = Math.round(currentAqi * reductionFactor);
  const healthScore = Math.min(100, Math.round((aqiReduction / 200) * 100));

  return {
    description: `Reduced personal particulate intake by roughly ${Math.round(reductionFactor * 100)}%`,
    aqiReduction,
    healthScore,
  };
}

/**
 * Computes aggregate environmental and health summary across multiple interventions.
 *
 * @param actions - List of actions and their active durations.
 * @returns Aggregated ImpactSummary.
 */
export function calculateOverallImpact(
  actions: readonly { readonly actionType: string; readonly durationDays: number }[],
): ImpactSummary {
  let totalCo2 = 0;
  const actionNames: string[] = [];

  for (const act of actions) {
    const saving = calculateCarbonSaved(act.actionType, act.durationDays);
    totalCo2 += saving.kgCo2Saved;
    actionNames.push(act.actionType);
  }

  return {
    totalCo2Saved: parseFloat(totalCo2.toFixed(2)),
    totalHealthScore: Math.min(100, Math.round(actions.length * 20)),
    actions: actionNames,
    generatedAt: new Date().toISOString(),
  };
}
