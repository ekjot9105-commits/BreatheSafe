/**
 * @fileoverview Domain entities for the GenAI Advisor module.
 * Defines models for daily routines, indoor air quality hacks, sustainable alternatives, and impact metrics.
 */

import type { AqiSeverity } from '@/modules/air-quality/domain/entities';

/** Represents a single low-emission daily schedule activity. */
export interface DailyRoutine {
  readonly time: string;
  readonly activity: string;
  readonly description: string;
  readonly emissionLevel: 'low' | 'medium' | 'high';
  readonly tip: string;
}

/** Represents an indoor air quality tip or hack. */
export interface IndoorTip {
  readonly title: string;
  readonly description: string;
  readonly difficulty: 'easy' | 'medium' | 'hard';
  readonly effectiveness: 'low' | 'medium' | 'high';
  readonly items?: readonly string[];
}

/** Represents a localized sustainable alternative to high-emission habits. */
export interface SustainableAlternative {
  readonly currentPractice: string;
  readonly alternative: string;
  readonly impactReduction: string;
  readonly description: string;
  readonly category: string;
}

/** Represents an environmental or health impact metric. */
export interface ImpactMetric {
  readonly name: string;
  readonly value: number;
  readonly unit: string;
  readonly description: string;
}

/** Input payload for requesting AI recommendations. */
export interface AiRecommendationRequest {
  readonly city: string;
  readonly aqi: number;
  readonly severity: AqiSeverity;
  readonly dominantPollutant: string;
  readonly userProfile?: {
    readonly householdSize?: number;
    readonly commuteType?: string;
    readonly cookingFuel?: string;
    readonly healthConditions?: readonly string[];
  };
}
