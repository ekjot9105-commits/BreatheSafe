/**
 * @fileoverview Application use-case for generating indoor air quality hacks via Gemini AI.
 */

import type { ApiResult } from '@/shared/types/api';
import { createSuccess } from '@/shared/types/api';
import type { IndoorTip, AiRecommendationRequest } from '../domain/entities';
import { buildIndoorTipsPrompt } from '../domain/prompt-templates';
import { generateAiRecommendation } from '../infrastructure/gemini-client';
import { indoorTipsArraySchema, CURATED_FALLBACK_INDOOR_TIPS } from '../domain/validators';

/** Parses and strictly validates raw JSON string into typed IndoorTip array. */
function parseAndValidateIndoorTips(rawText: string): IndoorTip[] {
  try {
    const match = rawText.match(/\[[\s\S]*\]/);
    if (!match) return [...CURATED_FALLBACK_INDOOR_TIPS];
    const parsed: unknown = JSON.parse(match[0]);
    const validationResult = indoorTipsArraySchema.safeParse(parsed);
    if (validationResult.success) {
      return validationResult.data;
    }
    return [...CURATED_FALLBACK_INDOOR_TIPS];
  } catch {
    return [...CURATED_FALLBACK_INDOOR_TIPS];
  }
}

/**
 * Generates indoor air purification and management hacks using Gemini AI.
 *
 * @param request - AQI and location request parameters.
 * @returns ApiResult with validated indoor tips.
 */
export async function generateIndoorTips(
  request: AiRecommendationRequest,
): Promise<ApiResult<IndoorTip[]>> {
  try {
    const { systemPrompt, userPrompt } = buildIndoorTipsPrompt(request);
    const aiResult = await generateAiRecommendation(systemPrompt, userPrompt);

    if (!aiResult.success) {
      return createSuccess([...CURATED_FALLBACK_INDOOR_TIPS]);
    }

    const tips = parseAndValidateIndoorTips(aiResult.data);
    return createSuccess(tips);
  } catch {
    return createSuccess([...CURATED_FALLBACK_INDOOR_TIPS]);
  }
}
