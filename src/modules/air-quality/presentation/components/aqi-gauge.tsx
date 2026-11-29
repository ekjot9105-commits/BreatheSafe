/**
 * @fileoverview Accessible visual gauge component displaying the numerical AQI and severity level.
 */

import React from 'react';
import type { AqiSeverity } from '@/modules/air-quality/domain/entities';
import {
  getAqiColor,
  getAqiLabel,
  getAqiTextColor,
} from '@/modules/air-quality/domain/aqi-calculator';

export interface AqiGaugeProps {
  readonly aqi: number;
  readonly severity: AqiSeverity;
  readonly location: string;
}

export function AqiGauge({ aqi, severity, location }: AqiGaugeProps): React.JSX.Element {
  const badgeBg = getAqiColor(severity);
  const textClass = getAqiTextColor(severity);
  const label = getAqiLabel(severity);

  return (
    <div
      role="region"
      aria-label={`Air Quality Index for ${location}`}
      className="flex flex-col items-center justify-center rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-8 text-center shadow-sm"
    >
      <span className="text-sm font-semibold uppercase tracking-wider text-[var(--color-muted-foreground)]">
        Live Air Quality Index
      </span>
      <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--color-card-foreground)]">
        {location}
      </h2>

      <div className="relative my-6 flex items-center justify-center">
        <div
          role="meter"
          aria-valuemin={0}
          aria-valuemax={500}
          aria-valuenow={aqi}
          aria-label={`AQI is ${aqi}, classified as ${label}`}
          className={`flex h-40 w-40 flex-col items-center justify-center rounded-full text-white shadow-lg transition-transform hover:scale-105 ${badgeBg}`}
        >
          <span className="text-5xl font-extrabold tracking-tight">{aqi}</span>
          <span className="text-xs font-semibold uppercase tracking-widest opacity-90">AQI</span>
        </div>
      </div>

      <div className="inline-flex items-center gap-2 rounded-full bg-[var(--color-muted)] px-4 py-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-current" style={{ color: 'inherit' }} />
        <span className={`text-base font-bold ${textClass}`}>{label}</span>
      </div>
    </div>
  );
}
