/**
 * @fileoverview Domain entities for the air quality module.
 * Defines the core types for AQI severity levels, pollutant data,
 * air quality readings, and geographic coordinates.
 */

/**
 * AQI severity classification levels based on the US EPA standard.
 * Used to categorize air quality readings into actionable health tiers.
 */
export type AqiSeverity =
  | 'good'
  | 'moderate'
  | 'unhealthy-sensitive'
  | 'unhealthy'
  | 'very-unhealthy'
  | 'hazardous';

/**
 * Represents a single pollutant measurement.
 *
 * @example
 * ```ts
 * const pm25: Pollutant = {
 *   code: 'pm25',
 *   name: 'PM2.5',
 *   value: 35.4,
 *   unit: 'µg/m³',
 * };
 * ```
 */
export interface Pollutant {
  /** The pollutant's short identifier code (e.g., 'pm25', 'o3'). */
  readonly code: string;
  /** The pollutant's display name (e.g., 'PM2.5'). */
  readonly name: string;
  /** The measured concentration value. */
  readonly value: number;
  /** The unit of measurement (e.g., 'µg/m³', 'ppb'). */
  readonly unit: string;
}

/**
 * Represents a complete air quality reading for a location.
 *
 * @example
 * ```ts
 * const reading: AirQualityReading = {
 *   location: 'New Delhi',
 *   aqi: 180,
 *   severity: 'unhealthy',
 *   dominantPollutant: 'PM2.5',
 *   healthRecommendation: 'Avoid outdoor activities.',
 *   pollutants: [],
 *   timestamp: new Date().toISOString(),
 * };
 * ```
 */
export interface AirQualityReading {
  /** The name of the monitoring location or city. */
  readonly location: string;
  /** The numeric Air Quality Index value (0–500+). */
  readonly aqi: number;
  /** The calculated severity classification. */
  readonly severity: AqiSeverity;
  /** The primary pollutant driving the AQI value. */
  readonly dominantPollutant: string;
  /** Health advisory text for the current AQI level. */
  readonly healthRecommendation: string;
  /** Array of individual pollutant measurements. */
  readonly pollutants: readonly Pollutant[];
  /** ISO 8601 timestamp of when the reading was taken. */
  readonly timestamp: string;
  /** Optional geographic coordinates of the monitoring station. */
  readonly coordinates?: Coordinates;
}

/**
 * Geographic coordinates representing a location on Earth.
 *
 * @example
 * ```ts
 * const coords: Coordinates = { latitude: 28.6139, longitude: 77.209 };
 * ```
 */
export interface Coordinates {
  /** Latitude in decimal degrees (-90 to 90). */
  readonly latitude: number;
  /** Longitude in decimal degrees (-180 to 180). */
  readonly longitude: number;
}
