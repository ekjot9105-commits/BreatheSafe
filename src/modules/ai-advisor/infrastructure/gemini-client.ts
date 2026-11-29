/**
 * @file Google Gemini generative AI client.
 *
 * Provides a thin wrapper around the `@google/generative-ai` SDK,
 * configured for deterministic, safety-focused content generation
 * used by the AI advisor module.
 */

import { GoogleGenerativeAI } from '@google/generative-ai';
import type { ApiResult } from '@/shared/types/api';
import { createSuccess, createError, ApiErrorCode } from '@/shared/types/api';
import { serverEnv } from '@/shared/lib/env';
import { sanitizeAiOutput } from '@/shared/lib/sanitizer';

/** Model identifiers used for content generation in order of preference. */
const GEMINI_MODELS = ['gemini-3.5-flash', 'gemini-3.8-flash', 'gemini-flash-latest'] as const;

/** Temperature for generation — low for factual / deterministic output. */
const GENERATION_TEMPERATURE = 0.3;

/** Nucleus sampling threshold. */
const GENERATION_TOP_P = 0.8;

/** Maximum tokens the model may emit per request. */
const GENERATION_MAX_OUTPUT_TOKENS = 2048;

/**
 * Generate an AI recommendation by sending system and user prompts to Gemini.
 * Tries the primary model ('gemini-3.5-flash') and falls back to alternate models
 * if transient errors (503/404) occur.
 *
 * The raw model output is sanitised before being returned.
 *
 * @param systemPrompt - Instructions that set the model's persona and rules.
 * @param userPrompt   - The concrete question or data the model should process.
 * @returns A discriminated {@link ApiResult} wrapping the sanitised text on success.
 */
export async function generateAiRecommendation(
  systemPrompt: string,
  userPrompt: string,
): Promise<ApiResult<string>> {
  const genAI = new GoogleGenerativeAI(serverEnv.GEMINI_API_KEY);
  const combinedPrompt = `${systemPrompt}\n\n${userPrompt}`;

  let lastError: Error | null = null;

  for (const modelId of GEMINI_MODELS) {
    try {
      const model = genAI.getGenerativeModel({
        model: modelId,
        generationConfig: {
          temperature: GENERATION_TEMPERATURE,
          topP: GENERATION_TOP_P,
          maxOutputTokens: GENERATION_MAX_OUTPUT_TOKENS,
        },
      });

      const generationResult = await model.generateContent(combinedPrompt);
      const response = generationResult.response;
      const text = response.text();

      if (text && text.trim().length > 0) {
        const sanitised = sanitizeAiOutput(text);
        return createSuccess(sanitised);
      }
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      // Continue to next candidate model if current model fails
      continue;
    }
  }

  const message = lastError ? lastError.message : 'All Gemini models failed to respond';

  if (message.includes('quota') || message.includes('429')) {
    return createError(ApiErrorCode.RATE_LIMITED, 'Gemini API quota exceeded');
  }

  return createError(ApiErrorCode.NETWORK_ERROR, message);
}
