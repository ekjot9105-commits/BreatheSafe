/**
 * @fileoverview Card component rendering a single low-emission daily routine task.
 */

import React from 'react';
import { Clock, AlertCircle } from 'lucide-react';
import type { DailyRoutine } from '@/modules/ai-advisor/domain/entities';

export interface RoutineCardProps {
  readonly routine: DailyRoutine;
}

export function RoutineCard({ routine }: RoutineCardProps): React.JSX.Element {
  const emissionColor =
    routine.emissionLevel === 'low'
      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
      : routine.emissionLevel === 'medium'
        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
        : 'bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300';

  return (
    <article
      className="flex flex-col justify-between rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-xs transition hover:shadow-md"
      aria-label={`Routine at ${routine.time}: ${routine.activity}`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-muted)] px-3 py-1 text-xs font-bold text-[var(--color-card-foreground)]">
            <Clock className="h-3.5 w-3.5 text-[var(--color-primary)]" aria-hidden="true" />
            {routine.time}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider ${emissionColor}`}
          >
            {routine.emissionLevel} emissions
          </span>
        </div>

        <h3 className="mt-4 text-lg font-bold text-[var(--color-card-foreground)]">
          {routine.activity}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
          {routine.description}
        </p>
      </div>

      {routine.tip && (
        <div className="mt-4 flex items-start gap-2 rounded-2xl bg-[var(--color-primary)]/5 p-3 text-xs text-[var(--color-primary)]">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{routine.tip}</span>
        </div>
      )}
    </article>
  );
}
