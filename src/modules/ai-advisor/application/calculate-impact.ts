/**
 * @fileoverview Application use-case for calculating environmental and health impact via Gemini AI.
 */

import type { ApiResult } from '@/shared/types/api';
import { createError, createSuccess, ApiErrorCode } from '@/shared/types/api';
import type { ImpactMetric, AiRecommendationRequest } from '../domain/entities';
import { buildImpactPrompt } from '../domain/prompt-templates';
import { generateAiRecommendation } from '../infrastructure/gemini-client';

/** Parses raw JSON string into typed ImpactMetric array. */
function parseImpactJson(rawText: string): ImpactMetric[] {
  const match = rawText.match(/\[[\s\S]*\]/);
  const jsonString = match ? match[0] : rawText;
  return JSON.parse(jsonString) as ImpactMetric[];
}

/**
 * Calculates quantified environmental impact and personal health savings.
 *
 * @param request - AQI and lifestyle context parameters.
 * @returns ApiResult with impact metrics.
 */
export async function calculateImpact(request: AiRecommendationRequest): Promise<ApiResult<ImpactMetric[]>> {
  try {
    const { systemPrompt, userPrompt } = buildImpactPrompt(request);
    const aiResult = await generateAiRecommendation(systemPrompt, userPrompt);

    if (!aiResult.success) {
      return aiResult;
    }

    const metrics = parseImpactJson(aiResult.data);
    return createSuccess(metrics);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to parse impact metrics';
    return createError(ApiErrorCode.AI_ERROR, message);
  }
}
