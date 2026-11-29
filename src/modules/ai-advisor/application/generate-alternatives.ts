/**
 * @fileoverview Application use-case for generating sustainable alternatives via Gemini AI.
 */

import type { ApiResult } from '@/shared/types/api';
import { createError, createSuccess, ApiErrorCode } from '@/shared/types/api';
import type { SustainableAlternative, AiRecommendationRequest } from '../domain/entities';
import { buildAlternativesPrompt } from '../domain/prompt-templates';
import { generateAiRecommendation } from '../infrastructure/gemini-client';

/** Parses raw JSON string into typed SustainableAlternative array. */
function parseAlternativesJson(rawText: string): SustainableAlternative[] {
  const match = rawText.match(/\[[\s\S]*\]/);
  const jsonString = match ? match[0] : rawText;
  return JSON.parse(jsonString) as SustainableAlternative[];
}

/**
 * Generates sustainable habit alternatives to reduce pollution footprint.
 *
 * @param request - AQI and location request parameters.
 * @returns ApiResult with sustainable alternatives.
 */
export async function generateAlternatives(request: AiRecommendationRequest): Promise<ApiResult<SustainableAlternative[]>> {
  try {
    const { systemPrompt, userPrompt } = buildAlternativesPrompt(request);
    const aiResult = await generateAiRecommendation(systemPrompt, userPrompt);

    if (!aiResult.success) {
      return aiResult;
    }

    const alternatives = parseAlternativesJson(aiResult.data);
    return createSuccess(alternatives);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to parse sustainable alternatives';
    return createError(ApiErrorCode.AI_ERROR, message);
  }
}
