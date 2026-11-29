/**
 * @fileoverview Next.js API Route handler for real-time Air Quality data.
 * GET /api/air-quality?city={cityName}
 */

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { RateLimiter } from '@/shared/lib/rate-limiter';
import { RATE_LIMIT_AQI } from '@/shared/constants/app';
import { getAirQuality } from '@/modules/air-quality/application/get-air-quality';

/** Module-level rate limiter for air quality requests. */
const rateLimiter = new RateLimiter(RATE_LIMIT_AQI.maxTokens, RATE_LIMIT_AQI.refillRatePerSecond);

/** Query parameters validation schema. */
const querySchema = z.object({
  city: z.string().min(1, 'City name is required').max(100),
});

/**
 * Handles GET request for city air quality.
 *
 * @param request - NextRequest with URL search params.
 * @returns JSON response containing AirQualityReading or error.
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  if (!rateLimiter.consume(1)) {
    return NextResponse.json(
      {
        success: false,
        error: { code: 'RATE_LIMITED', message: 'Too many requests. Please try again shortly.' },
      },
      { status: 429 },
    );
  }

  const { searchParams } = new URL(request.url);
  const parseResult = querySchema.safeParse({ city: searchParams.get('city') });

  if (!parseResult.success) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: parseResult.error.issues[0]?.message ?? 'Invalid city',
        },
      },
      { status: 400 },
    );
  }

  const result = await getAirQuality(parseResult.data.city);
  const status = result.success ? 200 : result.error.code === 'NOT_FOUND' ? 404 : 500;

  return NextResponse.json(result, { status });
}
