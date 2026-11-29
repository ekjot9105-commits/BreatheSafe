/**
 * @file WAQI (World Air Quality Index) API client.
 *
 * Fetches real-time air quality data from the WAQI feed endpoint
 * and transforms the response into a domain {@link AirQualityReading}.
 */

import type { ApiResult } from '@/shared/types/api';
import { createSuccess, createError, ApiErrorCode } from '@/shared/types/api';
import { serverEnv } from '@/shared/lib/env';
import type { AirQualityReading, Pollutant } from '@/modules/air-quality/domain/entities';
import {
  getAqiSeverity,
  getHealthRecommendation,
} from '@/modules/air-quality/domain/aqi-calculator';
import type { WaqiApiResponse } from './types';

/** Base URL for the WAQI REST API. */
const WAQI_BASE_URL = 'https://api.waqi.info' as const;

/** Request timeout in milliseconds. */
const FETCH_TIMEOUT_MS = 8000;

/** Pollutant codes that WAQI may include in the `iaqi` map. */
const KNOWN_POLLUTANT_KEYS = ['pm25', 'pm10', 'no2', 'o3', 'co', 'so2'] as const;

/**
 * Map a WAQI `iaqi` record into an array of domain {@link Pollutant} objects.
 *
 * @param iaqi - Individual AQI sub-index map from the WAQI response.
 * @returns An array of {@link Pollutant} entries for every recognised key present.
 */
function mapPollutants(iaqi: Record<string, { readonly v: number }>): Pollutant[] {
  return KNOWN_POLLUTANT_KEYS.filter((key) => key in iaqi).map((key) => ({
    code: key,
    name: key.toUpperCase().replace('25', '2.5'),
    value: iaqi[key]!.v,
    unit: 'µg/m³',
  }));
}

/**
 * Fetch the current air quality reading for a city from the WAQI API.
 * Uses direct feed endpoint first, and automatically falls back to WAQI keyword search
 * if the direct feed returns an unknown station or non-ok status.
 *
 * @param city - City name or WAQI station identifier (e.g. `"london"`, `"jaipur rajasthan"`).
 * @returns A discriminated {@link ApiResult} wrapping an {@link AirQualityReading} on success.
 */
export async function fetchAirQualityFromWaqi(city: string): Promise<ApiResult<AirQualityReading>> {
  try {
    const token = serverEnv.WAQI_API_TOKEN;

    // 1. Try direct feed endpoint
    const directUrl = `${WAQI_BASE_URL}/feed/${encodeURIComponent(city)}/?token=${token}`;
    const directResponse = await fetch(directUrl, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });

    if (directResponse.ok) {
      const directJson: WaqiApiResponse = await directResponse.json();
      if (
        directJson.status === 'ok' &&
        directJson.data &&
        typeof directJson.data.aqi === 'number'
      ) {
        return createSuccess(buildAirQualityReading(directJson.data));
      }
    }

    // 2. Fallback: Search WAQI for matching station
    const searchUrl = `${WAQI_BASE_URL}/search/?token=${token}&keyword=${encodeURIComponent(city)}`;
    const searchResponse = await fetch(searchUrl, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });

    if (searchResponse.ok) {
      const searchJson = await searchResponse.json();
      if (
        searchJson.status === 'ok' &&
        Array.isArray(searchJson.data) &&
        searchJson.data.length > 0
      ) {
        // Find first station with valid numeric AQI and UID
        interface SearchStation {
          uid?: number;
          aqi?: string | number;
          station?: { name?: string };
        }
        const stations = searchJson.data as SearchStation[];
        const validStation =
          stations.find((s) => s.uid && s.aqi && s.aqi !== '-' && !isNaN(Number(s.aqi))) ??
          stations[0];

        if (validStation?.uid) {
          const stationUrl = `${WAQI_BASE_URL}/feed/@${validStation.uid}/?token=${token}`;
          const stationResponse = await fetch(stationUrl, {
            signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
          });
          if (stationResponse.ok) {
            const stationJson: WaqiApiResponse = await stationResponse.json();
            if (
              stationJson.status === 'ok' &&
              stationJson.data &&
              typeof stationJson.data.aqi === 'number'
            ) {
              return createSuccess(buildAirQualityReading(stationJson.data));
            }
          }
        }
      }
    }

    // 3. Fallback: Try simplified city name (first word before comma or space)
    const simplifiedCity = city.split(/[, ]+/)[0]?.trim();
    if (simplifiedCity && simplifiedCity.toLowerCase() !== city.toLowerCase()) {
      const simplifiedUrl = `${WAQI_BASE_URL}/feed/${encodeURIComponent(simplifiedCity)}/?token=${token}`;
      const simplifiedResponse = await fetch(simplifiedUrl, {
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });
      if (simplifiedResponse.ok) {
        const simplifiedJson: WaqiApiResponse = await simplifiedResponse.json();
        if (
          simplifiedJson.status === 'ok' &&
          simplifiedJson.data &&
          typeof simplifiedJson.data.aqi === 'number'
        ) {
          return createSuccess(buildAirQualityReading(simplifiedJson.data));
        }
      }
    }

    return createError(
      ApiErrorCode.NOT_FOUND,
      `No active air quality station found for "${city}" on WAQI`,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown WAQI fetch error';
    return createError(ApiErrorCode.NETWORK_ERROR, message);
  }
}

/**
 * Helper to transform WAQI data object into domain AirQualityReading.
 */
function buildAirQualityReading(data: NonNullable<WaqiApiResponse['data']>): AirQualityReading {
  const severity = getAqiSeverity(data.aqi);
  const healthRecommendation = getHealthRecommendation(data.aqi);
  const pollutants = mapPollutants(data.iaqi);

  return {
    location: data.city.name,
    aqi: data.aqi,
    severity,
    dominantPollutant: data.dominentpol || 'pm25',
    pollutants,
    coordinates: {
      latitude: data.city.geo?.[0] ?? 0,
      longitude: data.city.geo?.[1] ?? 0,
    },
    healthRecommendation,
    timestamp: data.time.iso || new Date().toISOString(),
  };
}
