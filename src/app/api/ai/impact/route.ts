/**
 * @fileoverview Next.js API Route for AI quantified impact calculation.
 * POST /api/ai/impact
 */

import { NextRequest, NextResponse } from 'next/server';
import { RateLimiter } from '@/shared/lib/rate-limiter';
import { RATE_LIMIT_AI } from '@/shared/constants/app';
import { calculateImpact } from '@/modules/ai-advisor/application/calculate-impact';
import { aiRecommendationRequestSchema } from '@/modules/ai-advisor/domain/validators';

const rateLimiter = new RateLimiter(RATE_LIMIT_AI.maxTokens, RATE_LIMIT_AI.refillRatePerSecond);

export async function POST(request: NextRequest): Promise<NextResponse> {
  if (!rateLimiter.consume(1)) {
    return NextResponse.json(
      { success: false, error: { code: 'RATE_LIMITED', message: 'AI request limit reached.' } },
      { status: 429 },
    );
  }

  try {
    const body = await request.json();
    const parseResult = aiRecommendationRequestSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: parseResult.error.issues[0]?.message ?? 'Invalid impact calculation payload.',
          },
        },
        { status: 400 },
      );
    }

    const result = await calculateImpact(parseResult.data);
    return NextResponse.json(result, { status: result.success ? 200 : 500 });
  } catch {
    return NextResponse.json(
      { success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to calculate impact.' } },
      { status: 400 },
    );
  }
}
