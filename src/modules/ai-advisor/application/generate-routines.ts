/**
 * @fileoverview Application use-case for generating low-emission daily routines via Gemini AI.
 */

import type { ApiResult } from '@/shared/types/api';
import { createError, createSuccess, ApiErrorCode } from '@/shared/types/api';
import type { DailyRoutine, AiRecommendationRequest } from '../domain/entities';
import { buildRoutinePrompt } from '../domain/prompt-templates';
import { generateAiRecommendation } from '../infrastructure/gemini-client';

/**
 * Parses raw JSON string returned by Gemini into typed DailyRoutine array.
 */
function parseRoutinesJson(rawText: string): DailyRoutine[] {
  const match = rawText.match(/\[[\s\S]*\]/);
  const jsonString = match ? match[0] : rawText;
  return JSON.parse(jsonString) as DailyRoutine[];
}

/**
 * Generates low-emission daily routines tailored to current AQI and user profile.
 *
 * @param request - Current location, AQI severity, and user profile parameters.
 * @returns ApiResult with generated routines or error.
 */
export async function generateDailyRoutines(request: AiRecommendationRequest): Promise<ApiResult<DailyRoutine[]>> {
  try {
    const { systemPrompt, userPrompt } = buildRoutinePrompt(request);
    const aiResult = await generateAiRecommendation(systemPrompt, userPrompt);

    if (!aiResult.success) {
      return aiResult;
    }

    const routines = parseRoutinesJson(aiResult.data);
    return createSuccess(routines);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to parse AI routines response';
    return createError(ApiErrorCode.AI_ERROR, message);
  }
}
