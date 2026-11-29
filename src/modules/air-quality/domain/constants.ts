/**
 * @fileoverview Domain constants for air quality thresholds and pollutant details.
 * Defines standard EPA AQI breakpoints, pollutant metadata, and health recommendations.
 */

import type { AqiSeverity } from './entities';

/** Represents an AQI tier with bounds and UI styling attributes. */
export interface AqiBreakpoint {
  readonly min: number;
  readonly max: number;
  readonly severity: AqiSeverity;
  readonly label: string;
  readonly description: string;
  readonly color: string;
  readonly textColor: string;
}

/** Standard EPA AQI level definitions from Good (0-50) to Hazardous (301-500). */
export const AQI_BREAKPOINTS: readonly AqiBreakpoint[] = [
  {
    min: 0,
    max: 50,
    severity: 'good',
    label: 'Good',
    description: 'Air quality is satisfactory, and air pollution poses little or no risk.',
    color: 'bg-emerald-500',
    textColor: 'text-emerald-700',
  },
  {
    min: 51,
    max: 100,
    severity: 'moderate',
    label: 'Moderate',
    description:
      'Air quality is acceptable; however, sensitive individuals may experience mild effects.',
    color: 'bg-amber-400',
    textColor: 'text-amber-800',
  },
  {
    min: 101,
    max: 150,
    severity: 'unhealthy-sensitive',
    label: 'Unhealthy for Sensitive Groups',
    description:
      'Members of sensitive groups may experience health effects. The public is less likely to be affected.',
    color: 'bg-orange-500',
    textColor: 'text-orange-800',
  },
  {
    min: 151,
    max: 200,
    severity: 'unhealthy',
    label: 'Unhealthy',
    description:
      'Everyone may begin to experience health effects; sensitive groups may experience more serious effects.',
    color: 'bg-red-500',
    textColor: 'text-red-800',
  },
  {
    min: 201,
    max: 300,
    severity: 'very-unhealthy',
    label: 'Very Unhealthy',
    description:
      'Health alert: the risk of health effects is significantly increased for everyone.',
    color: 'bg-purple-600',
    textColor: 'text-purple-900',
  },
  {
    min: 301,
    max: 999,
    severity: 'hazardous',
    label: 'Hazardous',
    description: 'Health warning of emergency conditions: everyone is more likely to be affected.',
    color: 'bg-rose-900',
    textColor: 'text-rose-950',
  },
] as const;

/** Metadata mapping for recognized primary pollutants. */
export const POLLUTANT_INFO: Record<
  string,
  { readonly displayName: string; readonly unit: string; readonly description: string }
> = {
  pm25: {
    displayName: 'PM2.5',
    unit: 'µg/m³',
    description: 'Fine inhalable particles with diameters 2.5 micrometers and smaller',
  },
  pm10: {
    displayName: 'PM10',
    unit: 'µg/m³',
    description: 'Inhalable particles with diameters 10 micrometers and smaller',
  },
  no2: {
    displayName: 'NO₂',
    unit: 'µg/m³',
    description: 'Nitrogen dioxide from vehicular emissions and combustion',
  },
  o3: {
    displayName: 'Ozone (O₃)',
    unit: 'µg/m³',
    description: 'Ground-level ozone formed by chemical reactions of pollutants',
  },
  co: {
    displayName: 'CO',
    unit: 'µg/m³',
    description: 'Carbon monoxide produced by incomplete combustion of fuels',
  },
  so2: {
    displayName: 'SO₂',
    unit: 'µg/m³',
    description: 'Sulfur dioxide emitted by fossil fuel combustion at power plants',
  },
};

/** Default health recommendations grouped by AQI severity level. */
export const HEALTH_RECOMMENDATIONS: Record<AqiSeverity, string> = {
  good: 'Air quality is great! Ideal for outdoor activities and fresh-air ventilation.',
  moderate:
    'Air quality is acceptable. Sensitive individuals should consider reducing prolonged outdoor exertion.',
  'unhealthy-sensitive':
    'Children, the elderly, and individuals with respiratory conditions should limit outdoor time.',
  unhealthy: 'Wear an N95 mask outdoors, close windows, and run an indoor HEPA air purifier.',
  'very-unhealthy':
    'Avoid outdoor physical activity. Keep indoor air sealed and avoid polluting indoor sources.',
  hazardous:
    'Emergency health advisory. Remain indoors, seal doors and windows, and use air purification continuously.',
};
