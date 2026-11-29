/**
 * @fileoverview Unit tests for prompt template builders.
 */

import { describe, it, expect } from 'vitest';
import {
  buildRoutinePrompt,
  buildIndoorTipsPrompt,
  buildAlternativesPrompt,
  buildImpactPrompt,
} from '@/modules/ai-advisor/domain/prompt-templates';
import type { AiRecommendationRequest } from '@/modules/ai-advisor/domain/entities';

describe('prompt-templates', () => {
  const mockReq: AiRecommendationRequest = {
    city: 'New Delhi',
    aqi: 280,
    severity: 'very-unhealthy',
    dominantPollutant: 'pm25',
    userProfile: {
      householdSize: 4,
      commuteType: 'car',
      cookingFuel: 'lpg',
      healthConditions: ['asthma'],
    },
  };

  it('includes city and AQI in routine prompt', () => {
    const { userPrompt, systemPrompt } = buildRoutinePrompt(mockReq);
    expect(userPrompt).toContain('New Delhi');
    expect(userPrompt).toContain('280');
    expect(userPrompt).toContain('asthma');
    expect(systemPrompt).toContain('BreatheSafe AI');

    const fallbackReq: AiRecommendationRequest = {
      city: 'Delhi',
      aqi: 200,
      severity: 'unhealthy',
      dominantPollutant: 'pm25',
    };
    const fallbackRes = buildRoutinePrompt(fallbackReq);
    expect(fallbackRes.userPrompt).toContain('Standard family');
    expect(fallbackRes.userPrompt).toContain('None reported');
  });

  it('formats indoor tips prompt with strict JSON schema instructions', () => {
    const { userPrompt } = buildIndoorTipsPrompt(mockReq);
    expect(userPrompt).toContain('Corsi-Rosenthal Box');
    expect(userPrompt).toContain('New Delhi');
  });

  it('formats alternatives prompt requesting actionable categories', () => {
    const { userPrompt } = buildAlternativesPrompt(mockReq);
    expect(userPrompt).toContain('sustainable alternatives');
  });

  it('formats impact calculation prompt requesting quantified metrics', () => {
    const { userPrompt } = buildImpactPrompt(mockReq);
    expect(userPrompt).toContain('quantified environmental and health impact');
  });
});
