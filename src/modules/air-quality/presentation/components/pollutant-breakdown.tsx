/**
 * @fileoverview Semantic breakdown cards displaying individual pollutant concentrations.
 */

import React from 'react';
import type { Pollutant } from '@/modules/air-quality/domain/entities';
import { POLLUTANT_INFO } from '@/modules/air-quality/domain/constants';

export interface PollutantBreakdownProps {
  readonly pollutants: readonly Pollutant[];
}

export function PollutantBreakdown({ pollutants }: PollutantBreakdownProps): React.JSX.Element {
  if (pollutants.length === 0) {
    return (
      <p className="text-sm text-[var(--color-muted-foreground)]">
        No individual pollutant breakdowns reported.
      </p>
    );
  }

  return (
    <div className="w-full">
      <h3 className="mb-4 text-lg font-bold text-[var(--color-card-foreground)]">
        Individual Pollutant Concentrations
      </h3>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6" role="list">
        {pollutants.map((pollutant) => {
          const info = POLLUTANT_INFO[pollutant.code.toLowerCase()];
          const displayName = info?.displayName ?? pollutant.name ?? pollutant.code.toUpperCase();
          const unit = info?.unit ?? pollutant.unit ?? 'µg/m³';

          return (
            <div
              key={pollutant.code}
              role="listitem"
              className="flex flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 text-center shadow-xs"
            >
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted-foreground)]">
                {displayName}
              </dt>
              <dd className="mt-2 text-2xl font-extrabold text-[var(--color-card-foreground)]">
                {pollutant.value}
              </dd>
              <span className="text-[11px] text-[var(--color-muted-foreground)]">{unit}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
