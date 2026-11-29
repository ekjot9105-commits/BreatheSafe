/**
 * @fileoverview Application use-case for generating low-emission daily routines via Gemini AI.
 */

import type { ApiResult } from '@/shared/types/api';
import { createSuccess } from '@/shared/types/api';
import type { DailyRoutine, AiRecommendationRequest } from '../domain/entities';
import { buildRoutinePrompt } from '../domain/prompt-templates';
import { generateAiRecommendation } from '../infrastructure/gemini-client';
import { dailyRoutinesArraySchema, CURATED_FALLBACK_ROUTINES } from '../domain/validators';

/**
 * Parses and strictly validates raw JSON string returned by Gemini.
 * Falls back to curated evidence-based schedules if Gemini output fails validation.
 */
function parseAndValidateRoutines(rawText: string): DailyRoutine[] {
  try {
    const match = rawText.match(/\[[\s\S]*\]/);
    if (!match) return [...CURATED_FALLBACK_ROUTINES];
    const parsed: unknown = JSON.parse(match[0]);
    const validationResult = dailyRoutinesArraySchema.safeParse(parsed);
    if (validationResult.success) {
      return validationResult.data;
    }
    return [...CURATED_FALLBACK_ROUTINES];
  } catch {
    return [...CURATED_FALLBACK_ROUTINES];
  }
}

/**
 * Generates low-emission daily routines tailored to current AQI and user profile.
 *
 * @param request - Current location, AQI severity, and user profile parameters.
 * @returns ApiResult with validated routines.
 */
export async function generateDailyRoutines(
  request: AiRecommendationRequest,
): Promise<ApiResult<DailyRoutine[]>> {
  try {
    const { systemPrompt, userPrompt } = buildRoutinePrompt(request);
    const aiResult = await generateAiRecommendation(systemPrompt, userPrompt);

    if (!aiResult.success) {
      // Graceful degradation with curated evidence-based routines
      return createSuccess([...CURATED_FALLBACK_ROUTINES]);
    }

    const routines = parseAndValidateRoutines(aiResult.data);
    return createSuccess(routines);
  } catch {
    return createSuccess([...CURATED_FALLBACK_ROUTINES]);
  }
}
