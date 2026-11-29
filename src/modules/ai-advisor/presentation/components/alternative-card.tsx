/**
 * @fileoverview Card component presenting a sustainable choice replacing a high-emission habit.
 */

import React from 'react';
import { ArrowRight, Leaf, TrendingDown } from 'lucide-react';
import type { SustainableAlternative } from '@/modules/ai-advisor/domain/entities';

export interface AlternativeCardProps {
  readonly alternative: SustainableAlternative;
}

export function AlternativeCard({ alternative }: AlternativeCardProps): React.JSX.Element {
  return (
    <article
      className="flex flex-col justify-between rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-xs transition hover:shadow-md"
      aria-label={`Alternative: ${alternative.alternative}`}
    >
      <div>
        <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
          <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{alternative.category}</span>
        </div>

        <div className="mt-4 space-y-2">
          <div className="text-xs text-[var(--color-muted-foreground)] line-through">
            Current: {alternative.currentPractice}
          </div>
          <div className="flex items-center gap-2 text-base font-bold text-[var(--color-card-foreground)]">
            <ArrowRight className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
            <span>{alternative.alternative}</span>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
          {alternative.description}
        </p>
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-2xl bg-emerald-50/70 p-3 text-xs font-bold text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300">
        <TrendingDown className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
        <span>{alternative.impactReduction}</span>
      </div>
    </article>
  );
}
