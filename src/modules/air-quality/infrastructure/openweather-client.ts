/**
 * @file OpenWeatherMap fallback air quality client.
 *
 * Uses a two-step process (geocode → air pollution) to obtain air quality data
 * when the primary WAQI source is unavailable.
 */

import type { ApiResult } from '@/shared/types/api';
import { createSuccess, createError, ApiErrorCode } from '@/shared/types/api';
import { serverEnv } from '@/shared/lib/env';
import type { AirQualityReading, Pollutant } from '@/modules/air-quality/domain/entities';
import {
  getAqiSeverity,
  getHealthRecommendation,
} from '@/modules/air-quality/domain/aqi-calculator';
import type { OpenWeatherGeoResponse, OpenWeatherAirPollutionResponse } from './types';

/** Base URL for OpenWeatherMap APIs. */
const OWM_BASE_URL = 'https://api.openweathermap.org' as const;

/** Request timeout in milliseconds. */
const FETCH_TIMEOUT_MS = 8000;

/** Maximum number of geocoding results to request. */
const GEO_RESULT_LIMIT = 1;

/**
 * Mapping from OpenWeatherMap's 1-5 AQI scale to a 0-500 representative value.
 *
 * Index 0 is unused; indices 1–5 correspond to the OWM levels.
 */
const OWM_AQI_TO_STANDARD: Record<number, number> = {
  1: 25,
  2: 75,
  3: 125,
  4: 175,
  5: 300,
} as const;

/** Fallback AQI when the OWM value is outside the 1–5 range. */
const DEFAULT_OWM_AQI = 150;

/**
 * Convert OpenWeatherMap's 1–5 AQI scale to a 0–500 standard scale value.
 *
 * @param owmAqi - AQI on the OpenWeatherMap 1–5 scale.
 * @returns An approximate value on the 0–500 AQI scale.
 */
function convertOwmAqi(owmAqi: number): number {
  return OWM_AQI_TO_STANDARD[owmAqi] ?? DEFAULT_OWM_AQI;
}

/**
 * Map OWM component concentrations to domain {@link Pollutant} objects.
 *
 * @param components - Pollutant concentrations from the OWM response.
 * @returns An array of {@link Pollutant} entries.
 */
function mapComponents(
  components: OpenWeatherAirPollutionResponse['list'][0]['components'],
): Pollutant[] {
  return [
    { code: 'pm25', name: 'PM2.5', value: components.pm2_5, unit: 'µg/m³' },
    { code: 'pm10', name: 'PM10', value: components.pm10, unit: 'µg/m³' },
    { code: 'no2', name: 'NO2', value: components.no2, unit: 'µg/m³' },
    { code: 'o3', name: 'O3', value: components.o3, unit: 'µg/m³' },
    { code: 'co', name: 'CO', value: components.co, unit: 'µg/m³' },
    { code: 'so2', name: 'SO2', value: components.so2, unit: 'µg/m³' },
  ];
}

/** Identify dominant pollutant from list of pollutants. */
function findDominantPollutant(pollutants: Pollutant[]): string {
  return pollutants.reduce((dominant, cur) => (cur.value > dominant.value ? cur : dominant)).name;
}

/**
 * Fetch air quality data from OpenWeatherMap as a fallback source.
 *
 * Performs a geocode lookup followed by an air pollution query.
 *
 * @param city - City name to look up (e.g. `"Berlin"`).
 * @returns A discriminated {@link ApiResult} wrapping an {@link AirQualityReading}.
 *
 * @example
 * ```ts
 * const result = await fetchAirQualityFromOpenWeather('mumbai');
 * if (result.success) { console.log(result.data.severity); }
 * ```
 */
export async function fetchAirQualityFromOpenWeather(
  city: string,
): Promise<ApiResult<AirQualityReading>> {
  try {
    const apiKey = serverEnv.OPENWEATHER_API_KEY;

    /* Step 1 — Geocode the city name to coordinates. */
    const geoUrl = `${OWM_BASE_URL}/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=${GEO_RESULT_LIMIT}&appid=${apiKey}`;
    const geoResponse = await fetch(geoUrl, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
    if (!geoResponse.ok) {
      return createError(
        ApiErrorCode.NETWORK_ERROR,
        `OWM geocode returned HTTP ${geoResponse.status}`,
      );
    }

    const geoData: OpenWeatherGeoResponse = await geoResponse.json();
    const firstLocation = geoData[0];
    if (!firstLocation) {
      return createError(
        ApiErrorCode.VALIDATION_ERROR,
        `City "${city}" not found via OpenWeatherMap`,
      );
    }

    const { lat, lon, name: resolvedName } = firstLocation;

    /* Step 2 — Fetch air pollution for the coordinates. */
    const pollutionUrl = `${OWM_BASE_URL}/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`;
    const pollutionResponse = await fetch(pollutionUrl, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!pollutionResponse.ok) {
      return createError(
        ApiErrorCode.NETWORK_ERROR,
        `OWM pollution returned HTTP ${pollutionResponse.status}`,
      );
    }

    const pollutionData: OpenWeatherAirPollutionResponse = await pollutionResponse.json();
    const entry = pollutionData.list[0];
    if (!entry) {
      return createError(ApiErrorCode.INTERNAL_ERROR, 'OWM returned empty pollution data');
    }

    const standardAqi = convertOwmAqi(entry.main.aqi);
    const pollutants = mapComponents(entry.components);
    const severity = getAqiSeverity(standardAqi);
    const healthRecommendation = getHealthRecommendation(standardAqi);

    const reading: AirQualityReading = {
      location: resolvedName,
      aqi: standardAqi,
      severity,
      dominantPollutant: findDominantPollutant(pollutants),
      pollutants,
      coordinates: { latitude: lat, longitude: lon },
      healthRecommendation,
      timestamp: new Date().toISOString(),
    };

    return createSuccess(reading);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown OWM fetch error';
    return createError(ApiErrorCode.NETWORK_ERROR, message);
  }
}
