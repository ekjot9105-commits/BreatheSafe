/**
 * @fileoverview Pure calculation and utility functions for Air Quality Index (AQI).
 * Evaluates severity tiers, labels, badge styling, and health advisories.
 */

import type { AqiSeverity } from './entities';
import { AQI_BREAKPOINTS, HEALTH_RECOMMENDATIONS } from './constants';

/**
 * Calculates the severity category corresponding to a numerical AQI value.
 *
 * @param aqi - The Air Quality Index numerical value.
 * @returns The categorized AqiSeverity tier.
 * @example
 * ```ts
 * const severity = getAqiSeverity(155); // 'unhealthy'
 * ```
 */
export function getAqiSeverity(aqi: number): AqiSeverity {
  const boundedAqi = Math.max(0, aqi);
  for (const bp of AQI_BREAKPOINTS) {
    if (boundedAqi <= bp.max) {
      return bp.severity;
    }
  }
  return 'hazardous';
}

/**
 * Returns the human-readable descriptive label for an AQI severity.
 *
 * @param severity - The AqiSeverity tier.
 * @returns Formatted human-readable label string.
 */
export function getAqiLabel(severity: AqiSeverity): string {
  const bp = AQI_BREAKPOINTS.find((b) => b.severity === severity);
  return bp ? bp.label : 'Unknown';
}

/**
 * Returns the Tailwind background color CSS class for an AQI severity.
 *
 * @param severity - The AqiSeverity tier.
 * @returns Tailwind CSS background class string.
 */
export function getAqiColor(severity: AqiSeverity): string {
  const bp = AQI_BREAKPOINTS.find((b) => b.severity === severity);
  return bp ? bp.color : 'bg-gray-500';
}

/**
 * Returns the Tailwind text color CSS class for an AQI severity.
 *
 * @param severity - The AqiSeverity tier.
 * @returns Tailwind CSS text color class string.
 */
export function getAqiTextColor(severity: AqiSeverity): string {
  const bp = AQI_BREAKPOINTS.find((b) => b.severity === severity);
  return bp ? bp.textColor : 'text-gray-700';
}

/**
 * Returns evidence-based health guidance for an AQI value or severity level.
 *
 * @param aqiOrSeverity - Either numeric AQI value or severity string.
 * @returns Health advisory text.
 */
export function getHealthRecommendation(aqiOrSeverity: number | AqiSeverity): string {
  const severity =
    typeof aqiOrSeverity === 'number' ? getAqiSeverity(aqiOrSeverity) : aqiOrSeverity;
  return HEALTH_RECOMMENDATIONS[severity] ?? HEALTH_RECOMMENDATIONS.moderate;
}
