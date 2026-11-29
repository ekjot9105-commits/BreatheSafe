/**
 * @fileoverview Authoritative Zod validation schemas for the AI Advisor module.
 * Enforces strict runtime data validation and eliminates all \`z.any()\`.
 */

import { z } from 'zod';
export {
  CURATED_FALLBACK_ROUTINES,
  CURATED_FALLBACK_INDOOR_TIPS,
  CURATED_FALLBACK_ALTERNATIVES,
} from './curated-fallbacks';

/** Validated schema for user lifestyle profile passed to AI generators. */
export const userProfilePayloadSchema = z.object({
  householdSize: z.number().int().min(1).max(50).optional(),
  commuteType: z.string().max(50).optional(),
  cookingFuel: z.string().max(50).optional(),
  healthConditions: z.array(z.string().max(50)).optional(),
});

/** Schema enforcing strict validation on incoming AI recommendation requests. */
export const aiRecommendationRequestSchema = z.object({
  city: z.string().trim().min(1, 'City is required').max(100),
  aqi: z.number().int().min(0).max(1000),
  severity: z.enum([
    'good',
    'moderate',
    'unhealthy-sensitive',
    'unhealthy',
    'very-unhealthy',
    'hazardous',
  ]),
  dominantPollutant: z.string().trim().min(1).max(50),
  userProfile: userProfilePayloadSchema.optional(),
});

export type ValidatedAiRequest = z.infer<typeof aiRecommendationRequestSchema>;

/** Schema validating individual daily routine items returned by Gemini. */
export const dailyRoutineItemSchema = z.object({
  time: z.string().min(1).max(30),
  activity: z.string().min(1).max(150),
  description: z.string().min(1).max(500),
  emissionLevel: z.enum(['low', 'medium', 'high']),
  tip: z.string().min(1).max(300),
});

export const dailyRoutinesArraySchema = z.array(dailyRoutineItemSchema).min(1).max(10);

/** Schema validating indoor air quality tips. */
export const indoorTipItemSchema = z.object({
  title: z.string().min(1).max(150),
  description: z.string().min(1).max(500),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  effectiveness: z.enum(['low', 'medium', 'high']),
  items: z.array(z.string().max(100)).optional(),
});

export const indoorTipsArraySchema = z.array(indoorTipItemSchema).min(1).max(10);

/** Schema validating sustainable habit alternatives. */
export const sustainableAlternativeItemSchema = z.object({
  currentPractice: z.string().min(1).max(150),
  alternative: z.string().min(1).max(150),
  impactReduction: z.string().min(1).max(100),
  description: z.string().min(1).max(500),
  category: z.string().min(1).max(50),
});

export const sustainableAlternativesArraySchema = z
  .array(sustainableAlternativeItemSchema)
  .min(1)
  .max(10);

/** Schema validating quantified environmental/health impact metrics. */
export const impactMetricItemSchema = z.object({
  name: z.string().min(1).max(100),
  value: z.number(),
  unit: z.string().min(1).max(30),
  description: z.string().min(1).max(500),
});

export const impactMetricsArraySchema = z.array(impactMetricItemSchema).min(1).max(10);
