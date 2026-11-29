/**
 * @fileoverview Card component rendering an indoor air quality hack.
 */

import React from 'react';
import { CheckCircle2, Wrench, Zap } from 'lucide-react';
import type { IndoorTip } from '@/modules/ai-advisor/domain/entities';

export interface IndoorTipCardProps {
  readonly tip: IndoorTip;
}

export function IndoorTipCard({ tip }: IndoorTipCardProps): React.JSX.Element {
  return (
    <article
      className="flex flex-col justify-between rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-xs transition hover:shadow-md"
      aria-label={`Indoor Hack: ${tip.title}`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[var(--color-muted-foreground)]">
            <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
            {tip.difficulty} setup
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
            <Zap className="h-3 w-3" aria-hidden="true" />
            {tip.effectiveness} impact
          </span>
        </div>

        <h3 className="mt-3 text-lg font-bold text-[var(--color-card-foreground)]">{tip.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
          {tip.description}
        </p>

        {tip.items && tip.items.length > 0 && (
          <div className="mt-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-card-foreground)]">
              Items / Steps needed:
            </span>
            <ul className="mt-2 space-y-1 text-xs text-[var(--color-muted-foreground)]">
              {tip.items.map((item, idx) => (
                <li key={`item-${idx}`} className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-3.5 w-3.5 text-emerald-500 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}
