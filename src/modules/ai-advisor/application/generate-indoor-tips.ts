/**
 * @fileoverview Application use-case for generating indoor air quality hacks via Gemini AI.
 */

import type { ApiResult } from '@/shared/types/api';
import { createError, createSuccess, ApiErrorCode } from '@/shared/types/api';
import type { IndoorTip, AiRecommendationRequest } from '../domain/entities';
import { buildIndoorTipsPrompt } from '../domain/prompt-templates';
import { generateAiRecommendation } from '../infrastructure/gemini-client';

/** Parses raw JSON string into typed IndoorTip array. */
function parseIndoorTipsJson(rawText: string): IndoorTip[] {
  const match = rawText.match(/\[[\s\S]*\]/);
  const jsonString = match ? match[0] : rawText;
  return JSON.parse(jsonString) as IndoorTip[];
}

/**
 * Generates indoor air purification and management hacks using Gemini AI.
 *
 * @param request - AQI and location request parameters.
 * @returns ApiResult with indoor tips.
 */
export async function generateIndoorTips(request: AiRecommendationRequest): Promise<ApiResult<IndoorTip[]>> {
  try {
    const { systemPrompt, userPrompt } = buildIndoorTipsPrompt(request);
    const aiResult = await generateAiRecommendation(systemPrompt, userPrompt);

    if (!aiResult.success) {
      return aiResult;
    }

    const tips = parseIndoorTipsJson(aiResult.data);
    return createSuccess(tips);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to parse indoor tips AI response';
    return createError(ApiErrorCode.AI_ERROR, message);
  }
}
