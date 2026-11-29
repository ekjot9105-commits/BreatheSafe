/**
 * @file Data Transfer Objects (DTOs) for external air quality APIs.
 *
 * Defines the response shapes returned by the WAQI and OpenWeatherMap APIs
 * so they can be safely parsed and transformed into domain entities.
 */

/**
 * Response shape returned by the WAQI (World Air Quality Index) feed endpoint.
 *
 * @example
 * ```ts
 * const response: WaqiApiResponse = await fetch(url).then(r => r.json());
 * if (response.status === 'ok') { ... }
 * ```
 */
export interface WaqiApiResponse {
  /** Status string — `'ok'` indicates a successful response. */
  readonly status: string;
  /** Payload containing AQI data for the requested city. */
  readonly data: {
    /** Overall Air Quality Index value (0–500+). */
    readonly aqi: number;
    /** City metadata. */
    readonly city: {
      /** Human-readable city name. */
      readonly name: string;
      /** Geographic coordinates as `[latitude, longitude]`. */
      readonly geo: [number, number];
    };
    /** Key of the dominant pollutant (e.g. `'pm25'`, `'o3'`). */
    readonly dominentpol: string;
    /** Individual pollutant sub-index values keyed by pollutant code. */
    readonly iaqi: Record<string, { readonly v: number }>;
    /** Timestamp metadata. */
    readonly time: {
      /** ISO-8601 formatted measurement time. */
      readonly iso: string;
    };
  };
}

/**
 * Response shape returned by the OpenWeatherMap Geocoding API.
 *
 * @example
 * ```ts
 * const geoResults: OpenWeatherGeoResponse = await fetch(geoUrl).then(r => r.json());
 * const { lat, lon } = geoResults[0];
 * ```
 */
export type OpenWeatherGeoResponse = ReadonlyArray<{
  /** City name. */
  readonly name: string;
  /** Latitude. */
  readonly lat: number;
  /** Longitude. */
  readonly lon: number;
}>;

/**
 * Response shape returned by the OpenWeatherMap Air Pollution API.
 *
 * @example
 * ```ts
 * const pollution: OpenWeatherAirPollutionResponse = await fetch(pollutionUrl).then(r => r.json());
 * const { aqi } = pollution.list[0].main;
 * ```
 */
export interface OpenWeatherAirPollutionResponse {
  /** Array of air pollution data entries (typically one element). */
  readonly list: ReadonlyArray<{
    /** Main AQI classification (1–5 scale). */
    readonly main: {
      /** Air Quality Index on the OpenWeatherMap 1–5 scale. */
      readonly aqi: number;
    };
    /** Individual pollutant concentrations in µg/m³. */
    readonly components: {
      /** Carbon monoxide concentration. */
      readonly co: number;
      /** Nitrogen monoxide concentration. */
      readonly no: number;
      /** Nitrogen dioxide concentration. */
      readonly no2: number;
      /** Ozone concentration. */
      readonly o3: number;
      /** Sulphur dioxide concentration. */
      readonly so2: number;
      /** Fine particulate matter (PM2.5) concentration. */
      readonly pm2_5: number;
      /** Coarse particulate matter (PM10) concentration. */
      readonly pm10: number;
      /** Ammonia concentration. */
      readonly nh3: number;
    };
  }>;
}
