/**
 * @fileoverview Application use-case for generating sustainable alternatives via Gemini AI.
 */

import type { ApiResult } from '@/shared/types/api';
import { createSuccess } from '@/shared/types/api';
import type { SustainableAlternative, AiRecommendationRequest } from '../domain/entities';
import { buildAlternativesPrompt } from '../domain/prompt-templates';
import { generateAiRecommendation } from '../infrastructure/gemini-client';
import {
  sustainableAlternativesArraySchema,
  CURATED_FALLBACK_ALTERNATIVES,
} from '../domain/validators';

/** Parses and strictly validates raw JSON string into typed SustainableAlternative array. */
function parseAndValidateAlternatives(rawText: string): SustainableAlternative[] {
  try {
    const match = rawText.match(/\[[\s\S]*\]/);
    if (!match) return [...CURATED_FALLBACK_ALTERNATIVES];
    const parsed: unknown = JSON.parse(match[0]);
    const validationResult = sustainableAlternativesArraySchema.safeParse(parsed);
    if (validationResult.success) {
      return validationResult.data;
    }
    return [...CURATED_FALLBACK_ALTERNATIVES];
  } catch {
    return [...CURATED_FALLBACK_ALTERNATIVES];
  }
}

/**
 * Generates sustainable habit alternatives to reduce pollution footprint.
 *
 * @param request - AQI and location request parameters.
 * @returns ApiResult with validated sustainable alternatives.
 */
export async function generateAlternatives(
  request: AiRecommendationRequest,
): Promise<ApiResult<SustainableAlternative[]>> {
  try {
    const { systemPrompt, userPrompt } = buildAlternativesPrompt(request);
    const aiResult = await generateAiRecommendation(systemPrompt, userPrompt);

    if (!aiResult.success) {
      return createSuccess([...CURATED_FALLBACK_ALTERNATIVES]);
    }

    const alternatives = parseAndValidateAlternatives(aiResult.data);
    return createSuccess(alternatives);
  } catch {
    return createSuccess([...CURATED_FALLBACK_ALTERNATIVES]);
  }
}
