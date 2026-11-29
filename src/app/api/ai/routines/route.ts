/**
 * @fileoverview Next.js API Route for generating AI low-emission daily routines.
 * POST /api/ai/routines
 */

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { RateLimiter } from '@/shared/lib/rate-limiter';
import { RATE_LIMIT_AI } from '@/shared/constants/app';
import { generateDailyRoutines } from '@/modules/ai-advisor/application/generate-routines';
import type { AiRecommendationRequest } from '@/modules/ai-advisor/domain/entities';

const rateLimiter = new RateLimiter(RATE_LIMIT_AI.maxTokens, RATE_LIMIT_AI.refillRatePerSecond);

const requestSchema = z.object({
  city: z.string().min(1),
  aqi: z.number().int().min(0),
  severity: z.string().min(1),
  dominantPollutant: z.string().min(1),
  userProfile: z
    .object({
      householdSize: z.number().optional(),
      commuteType: z.string().optional(),
      cookingFuel: z.string().optional(),
      healthConditions: z.array(z.string()).optional(),
    })
    .optional(),
});

/**
 * Handles POST requests to generate daily routines using Gemini AI.
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  if (!rateLimiter.consume(1)) {
    return NextResponse.json(
      {
        success: false,
        error: { code: 'RATE_LIMITED', message: 'AI rate limit exceeded. Please wait a moment.' },
      },
      { status: 429 },
    );
  }

  try {
    const body = await request.json();
    const parseResult = requestSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: { code: 'VALIDATION_ERROR', message: 'Invalid request payload.' },
        },
        { status: 400 },
      );
    }

    const result = await generateDailyRoutines(parseResult.data as AiRecommendationRequest);
    return NextResponse.json(result, { status: result.success ? 200 : 500 });
  } catch {
    return NextResponse.json(
      { success: false, error: { code: 'INTERNAL_ERROR', message: 'Malformed JSON payload.' } },
      { status: 400 },
    );
  }
}
