/**
 * @fileoverview Client hook for querying air quality data from the backend route handler.
 */
'use client';

import { useState, useCallback } from 'react';
import type { AirQualityReading } from '@/modules/air-quality/domain/entities';

export interface UseAirQualityReturn {
  readonly data: AirQualityReading | null;
  readonly loading: boolean;
  readonly error: string | null;
  readonly fetchAirQuality: (city: string) => Promise<void>;
}

/**
 * Manages fetching and local state for live air quality telemetry.
 */
export function useAirQuality(): UseAirQualityReturn {
  const [data, setData] = useState<AirQualityReading | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAirQuality = useCallback(async (city: string) => {
    if (!city.trim()) return;
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/air-quality?city=${encodeURIComponent(city.trim())}`);
      const json = await response.json();

      if (!response.ok || !json.success) {
        throw new Error(json.error?.message || 'Failed to fetch air quality data');
      }

      setData(json.data);
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('breathe-safe-current-reading', JSON.stringify(json.data));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, fetchAirQuality };
}
