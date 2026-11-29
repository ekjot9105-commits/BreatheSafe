import { describe, it, expect } from 'vitest';
import {
  aiRecommendationRequestSchema,
  dailyRoutinesArraySchema,
  indoorTipsArraySchema,
  sustainableAlternativesArraySchema,
  impactMetricsArraySchema,
  CURATED_FALLBACK_ROUTINES,
  CURATED_FALLBACK_INDOOR_TIPS,
  CURATED_FALLBACK_ALTERNATIVES,
} from '@/modules/ai-advisor/domain/validators';

describe('AI Advisor Domain Validators', () => {
  it('validates a correct AI recommendation request', () => {
    const valid = {
      city: 'Delhi',
      aqi: 240,
      severity: 'very-unhealthy',
      dominantPollutant: 'pm25',
      userProfile: {
        householdSize: 4,
        commuteType: 'Metro',
        cookingFuel: 'LPG',
        healthConditions: ['Asthma'],
      },
    };
    const res = aiRecommendationRequestSchema.safeParse(valid);
    expect(res.success).toBe(true);
  });

  it('rejects invalid request data', () => {
    const invalid = { city: '', aqi: -1, severity: 'unknown', dominantPollutant: '' };
    const res = aiRecommendationRequestSchema.safeParse(invalid);
    expect(res.success).toBe(false);
  });

  it('validates curated fallback routines schema', () => {
    const res = dailyRoutinesArraySchema.safeParse(CURATED_FALLBACK_ROUTINES);
    expect(res.success).toBe(true);
  });

  it('validates curated fallback indoor tips schema', () => {
    const res = indoorTipsArraySchema.safeParse(CURATED_FALLBACK_INDOOR_TIPS);
    expect(res.success).toBe(true);
  });

  it('validates curated fallback alternatives schema', () => {
    const res = sustainableAlternativesArraySchema.safeParse(CURATED_FALLBACK_ALTERNATIVES);
    expect(res.success).toBe(true);
  });

  it('validates impact metrics array schema', () => {
    const sample = [
      { name: 'CO2 Saved', value: 12.5, unit: 'kg CO2e', description: 'Carbon reduction' },
    ];
    const res = impactMetricsArraySchema.safeParse(sample);
    expect(res.success).toBe(true);
  });
});
