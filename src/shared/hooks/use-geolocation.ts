/**
 * @fileoverview Custom React hook for accessing the browser's Geolocation API.
 * Provides the user's current latitude and longitude with loading and error states.
 */

'use client';

import { useCallback, useEffect, useState } from 'react';

/** Maximum time in milliseconds to wait for a geolocation response. */
const GEOLOCATION_TIMEOUT_MS = 10_000;

/** Maximum age in milliseconds for a cached geolocation position. */
const GEOLOCATION_MAX_AGE_MS = 300_000;

/** State returned by the useGeolocation hook. */
interface GeolocationState {
  /** The user's current latitude, or null if unavailable. */
  readonly latitude: number | null;
  /** The user's current longitude, or null if unavailable. */
  readonly longitude: number | null;
  /** Whether the geolocation request is in progress. */
  readonly loading: boolean;
  /** An error message if the geolocation request failed, or null. */
  readonly error: string | null;
}

/** Default state before any geolocation request is made. */
const INITIAL_STATE: GeolocationState = {
  latitude: null,
  longitude: null,
  loading: true,
  error: null,
};

/**
 * Accesses the browser's Geolocation API to retrieve the user's position.
 * Handles permission errors, timeouts, and unsupported browsers gracefully.
 *
 * @returns An object containing latitude, longitude, loading, and error states.
 * @example
 * ```tsx
 * function LocationDisplay() {
 *   const { latitude, longitude, loading, error } = useGeolocation();
 *   if (loading) return <p>Loading location...</p>;
 *   if (error) return <p>Error: {error}</p>;
 *   return <p>Lat: {latitude}, Lng: {longitude}</p>;
 * }
 * ```
 */
export function useGeolocation(): GeolocationState {
  const [state, setState] = useState<GeolocationState>(INITIAL_STATE);

  const handleSuccess = useCallback((position: GeolocationPosition) => {
    setState({
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
      loading: false,
      error: null,
    });
  }, []);

  const handleError = useCallback((positionError: GeolocationPositionError) => {
    setState({
      latitude: null,
      longitude: null,
      loading: false,
      error: positionError.message,
    });
  }, []);

  useEffect(() => {
    if (!navigator.geolocation) {
      const timer = setTimeout(() => {
        setState({
          latitude: null,
          longitude: null,
          loading: false,
          error: 'Geolocation is not supported by this browser',
        });
      }, 0);
      return () => clearTimeout(timer);
    }

    navigator.geolocation.getCurrentPosition(handleSuccess, handleError, {
      enableHighAccuracy: false,
      timeout: GEOLOCATION_TIMEOUT_MS,
      maximumAge: GEOLOCATION_MAX_AGE_MS,
    });
  }, [handleSuccess, handleError]);

  return state;
}
