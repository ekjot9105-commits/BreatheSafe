/**
 * @fileoverview Card component displaying a single environmental impact metric.
 */

import React from 'react';
import { Activity, ShieldCheck, TrendingUp, Award } from 'lucide-react';
import type { ImpactMetric } from '@/modules/ai-advisor/domain/entities';

export interface ImpactMetricCardProps {
  readonly metric: ImpactMetric;
  readonly index?: number;
}

const METRIC_ICONS = [TrendingUp, ShieldCheck, Activity, Award];

export function ImpactMetricCard({ metric, index = 0 }: ImpactMetricCardProps): React.JSX.Element {
  const IconComponent = METRIC_ICONS[index % METRIC_ICONS.length] ?? TrendingUp;

  return (
    <div
      role="region"
      aria-label={`${metric.name}: ${metric.value} ${metric.unit}`}
      className="flex flex-col justify-between rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-xs transition hover:shadow-md"
    >
      <div>
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-muted-foreground)]">
            {metric.name}
          </span>
          <span className="rounded-xl bg-blue-50 p-2 text-[var(--color-primary)] dark:bg-blue-950/50">
            <IconComponent className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>

        <div className="mt-4 flex items-baseline gap-2">
          <span className="text-4xl font-extrabold tracking-tight text-[var(--color-card-foreground)]">
            {metric.value}
          </span>
          <span className="text-sm font-bold text-[var(--color-primary)]">{metric.unit}</span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
          {metric.description}
        </p>
      </div>
    </div>
  );
}
