/**
 * @fileoverview Domain models for calculating and tracking environmental impact.
 */

/** Quantified carbon savings for an action over a specified duration. */
export interface CarbonSaving {
  readonly actionName: string;
  readonly kgCo2Saved: number;
  readonly timeframeDays: number;
}

/** Health protection metric derived from reduced exposure. */
export interface HealthBenefit {
  readonly description: string;
  readonly aqiReduction: number;
  readonly healthScore: number;
}

/** Summary aggregating overall impact across multiple sustainable interventions. */
export interface ImpactSummary {
  readonly totalCo2Saved: number;
  readonly totalHealthScore: number;
  readonly actions: readonly string[];
  readonly generatedAt: string;
}
