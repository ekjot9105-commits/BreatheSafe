/**
 * @fileoverview Next.js API Route for generating AI indoor air quality hacks.
 * POST /api/ai/indoor-tips
 */

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { RateLimiter } from '@/shared/lib/rate-limiter';
import { RATE_LIMIT_AI } from '@/shared/constants/app';
import { generateIndoorTips } from '@/modules/ai-advisor/application/generate-indoor-tips';
import type { AiRecommendationRequest } from '@/modules/ai-advisor/domain/entities';
import { userProfilePayloadSchema } from '@/modules/ai-advisor/domain/validators';

const rateLimiter = new RateLimiter(RATE_LIMIT_AI.maxTokens, RATE_LIMIT_AI.refillRatePerSecond);

const requestSchema = z.object({
  city: z.string().min(1),
  aqi: z.number().int().min(0),
  severity: z.string().min(1),
  dominantPollutant: z.string().min(1),
  userProfile: userProfilePayloadSchema.optional(),
});

export async function POST(request: NextRequest): Promise<NextResponse> {
  if (!rateLimiter.consume(1)) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'RATE_LIMITED',
          message: 'AI rate limit reached. Please retry in a few seconds.',
        },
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
          error: { code: 'VALIDATION_ERROR', message: 'Invalid indoor tips parameters.' },
        },
        { status: 400 },
      );
    }

    const result = await generateIndoorTips(parseResult.data as AiRecommendationRequest);
    return NextResponse.json(result, { status: result.success ? 200 : 500 });
  } catch {
    return NextResponse.json(
      { success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to process request.' } },
      { status: 400 },
    );
  }
}
