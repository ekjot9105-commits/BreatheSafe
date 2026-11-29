/**
 * @fileoverview Community Clean-Air Action Hub component.
 * Displays neighborhood collective commitments and smog mitigation impact.
 */
'use client';

import React, { useState } from 'react';
import { Users, Shield, Sparkles, CheckCircle2 } from 'lucide-react';

export function CommunityHub(): React.JSX.Element {
  const [pledged, setPledged] = useState(false);
  const [pledgeCount, setPledgeCount] = useState(142);

  const handlePledge = () => {
    if (!pledged) {
      setPledged(true);
      setPledgeCount((prev) => prev + 1);
    }
  };

  return (
    <section
      aria-labelledby="community-action-heading"
      className="mt-12 rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8 shadow-xs"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Community Collective Action</span>
          </div>
          <h2
            id="community-action-heading"
            className="mt-2 text-2xl font-black text-[var(--color-card-foreground)]"
          >
            Neighborhood Smog Mitigation Hub
          </h2>
          <p className="mt-1 text-sm text-[var(--color-muted-foreground)] max-w-2xl">
            Clean air is a shared resource. See how joint lifestyle changes across your district
            reduce localized inversion spikes.
          </p>
        </div>

        <button
          type="button"
          onClick={handlePledge}
          disabled={pledged}
          className={`inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold text-white transition ${
            pledged
              ? 'bg-emerald-600 cursor-default'
              : 'bg-[var(--color-primary)] hover:opacity-90 shadow-sm'
          }`}
        >
          {pledged ? (
            <>
              <CheckCircle2 className="h-4 w-4" />
              <span>Pledged Clean Air Ally!</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              <span>Join Clean Air Community</span>
            </>
          )}
        </button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-[var(--color-muted)] p-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-muted-foreground)]">
            Active Households
          </span>
          <p className="mt-2 text-3xl font-extrabold text-[var(--color-card-foreground)]">
            {pledgeCount.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-[var(--color-muted-foreground)]">
            Committed to low-emission heating &amp; shared transit this week.
          </p>
        </div>

        <div className="rounded-2xl bg-[var(--color-muted)] p-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-muted-foreground)]">
            District Emissions Averted
          </span>
          <p className="mt-2 text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
            ~1,480 <span className="text-sm font-bold">kg CO₂e</span>
          </p>
          <p className="mt-1 text-xs text-[var(--color-muted-foreground)]">
            Calculated via IPCC emission factors from shared carpools &amp; induction cooking.
          </p>
        </div>

        <div className="rounded-2xl bg-[var(--color-muted)] p-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-muted-foreground)]">
            Neighborhood Alert
          </span>
          <div className="mt-2 flex items-center gap-1.5 font-bold text-amber-600 dark:text-amber-400 text-sm">
            <Shield className="h-4 w-4 shrink-0" />
            <span>Thermal Inversion Advisory</span>
          </div>
          <p className="mt-1 text-xs text-[var(--color-muted-foreground)]">
            Ventilation window: 12:00 PM – 2:00 PM only. Seal windows at dusk.
          </p>
        </div>
      </div>
    </section>
  );
}
