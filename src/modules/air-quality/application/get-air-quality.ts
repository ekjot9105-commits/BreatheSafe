/**
 * @fileoverview Application use-case orchestrator for fetching air quality data.
 * Queries the primary WAQI station and gracefully falls back to OpenWeatherMap with TTL caching.
 */

import type { ApiResult } from '@/shared/types/api';
import { createError } from '@/shared/types/api';
import { ApiErrorCode } from '@/shared/types/api';
import { TtlCache } from '@/shared/lib/cache';
import { CACHE_TTL_MS } from '@/shared/constants/app';
import type { AirQualityReading } from '../domain/entities';
import { fetchAirQualityFromWaqi } from '../infrastructure/waqi-client';
import { fetchAirQualityFromOpenWeather } from '../infrastructure/openweather-client';

/** In-memory cache instance for air quality data per city. */
const airQualityCache = new TtlCache<AirQualityReading>(CACHE_TTL_MS);

/**
 * Fetches real-time air quality reading for a requested city with caching and fallback.
 *
 * @param city - City name or regional monitoring station.
 * @returns Promise resolving to ApiResult containing the AirQualityReading.
 * @example
 * ```ts
 * const result = await getAirQuality('London');
 * if (result.success) { console.log(result.data.aqi); }
 * ```
 */
export async function getAirQuality(city: string): Promise<ApiResult<AirQualityReading>> {
  const normalizedCity = city.trim().toLowerCase();
  if (!normalizedCity) {
    return createError(ApiErrorCode.VALIDATION_ERROR, 'City name is required.');
  }

  // 1. Check in-memory cache
  const cached = airQualityCache.get(normalizedCity);
  if (cached) {
    return { success: true, data: cached };
  }

  // 2. Query primary station (WAQI)
  const waqiResult = await fetchAirQualityFromWaqi(normalizedCity);
  if (waqiResult.success) {
    airQualityCache.set(normalizedCity, waqiResult.data);
    return waqiResult;
  }

  // 3. Fallback to secondary station (OpenWeatherMap)
  const owmResult = await fetchAirQualityFromOpenWeather(normalizedCity);
  if (owmResult.success) {
    airQualityCache.set(normalizedCity, owmResult.data);
    return owmResult;
  }

  // 4. Return meaningful error if both sources fail
  return createError(
    ApiErrorCode.NETWORK_ERROR,
    `Unable to retrieve air quality for "${city}". Error: ${waqiResult.error.message}`,
  );
}
