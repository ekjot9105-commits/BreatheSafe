/**
 * @fileoverview Interactive dashboard composing search, gauge, advice, and quick actions.
 */
'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldAlert, Sparkles, Home, Leaf } from 'lucide-react';
import { useAirQuality } from '../hooks/use-air-quality';
import { LocationSearch } from './location-search';
import { AqiGauge } from './aqi-gauge';
import { PollutantBreakdown } from './pollutant-breakdown';
import { LoadingSkeleton } from '@/shared/components/loading-skeleton';
import { ErrorDisplay } from '@/shared/components/error-display';
import { ROUTES } from '@/shared/constants/app';

export function AqiDashboard(): React.JSX.Element {
  const { data, loading, error, fetchAirQuality } = useAirQuality();

  useEffect(() => {
    // Default initial location
    fetchAirQuality('New Delhi');
  }, [fetchAirQuality]);

  return (
    <div className="space-y-8">
      <LocationSearch onSearch={fetchAirQuality} loading={loading} initialCity="New Delhi" />

      {loading && <LoadingSkeleton lines={4} className="max-w-xl mx-auto py-8" />}

      {error && (
        <ErrorDisplay
          message={error}
          onRetry={() => fetchAirQuality('New Delhi')}
          className="max-w-xl mx-auto"
        />
      )}

      {data && !loading && (
        <div className="space-y-8 animate-in fade-in duration-300">
          <div className="grid gap-6 md:grid-cols-2">
            <AqiGauge aqi={data.aqi} severity={data.severity} location={data.location} />

            <div className="flex flex-col justify-between rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-8 shadow-sm">
              <div>
                <div className="flex items-center gap-2 text-[var(--color-primary)]">
                  <ShieldAlert className="h-6 w-6" aria-hidden="true" />
                  <h3 className="text-xl font-bold">Health &amp; Smog Advisory</h3>
                </div>
                <p className="mt-4 text-base leading-relaxed text-[var(--color-card-foreground)]">
                  {data.healthRecommendation}
                </p>
                <div className="mt-6 rounded-2xl bg-[var(--color-muted)] p-4 text-sm text-[var(--color-muted-foreground)]">
                  <span className="font-semibold text-[var(--color-card-foreground)]">
                    Dominant Factor:{' '}
                  </span>
                  {data.dominantPollutant.toUpperCase()} is the primary driver of today&apos;s air
                  quality.
                </div>
              </div>

              <div className="mt-6 border-t border-[var(--color-border)] pt-4">
                <p className="text-xs text-[var(--color-muted-foreground)]">
                  Last monitored: {new Date(data.timestamp).toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <PollutantBreakdown pollutants={data.pollutants} />

          {/* Quick GenAI Navigation Panel */}
          <div className="rounded-3xl border border-[var(--color-primary)]/20 bg-[var(--color-primary)]/5 p-6 sm:p-8">
            <div className="flex items-center gap-2 text-[var(--color-primary)]">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
              <h3 className="text-lg font-bold">GenAI Smog Navigation Assistants</h3>
            </div>
            <p className="mt-1 text-sm text-[var(--color-muted-foreground)]">
              Generate routines, indoor purification plans, and tailored alternatives based on your
              profile and {data.location}&apos;s live {data.aqi} AQI.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <Link
                href={ROUTES.ROUTINES}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 shadow-xs transition hover:border-[var(--color-primary)] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-blue-100 p-2 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                      <Sparkles className="h-5 w-5" />
                    </span>
                    <ArrowRight className="h-4 w-4 text-[var(--color-muted-foreground)] transition group-hover:translate-x-1" />
                  </div>
                  <h4 className="mt-3 font-bold text-[var(--color-card-foreground)]">
                    Daily Routines
                  </h4>
                  <p className="mt-1 text-xs text-[var(--color-muted-foreground)]">
                    Low-emission timed schedules minimizing heavy smog exposure.
                  </p>
                </div>
              </Link>

              <Link
                href={ROUTES.INDOOR_TIPS}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 shadow-xs transition hover:border-[var(--color-primary)] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-emerald-100 p-2 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                      <Home className="h-5 w-5" />
                    </span>
                    <ArrowRight className="h-4 w-4 text-[var(--color-muted-foreground)] transition group-hover:translate-x-1" />
                  </div>
                  <h4 className="mt-3 font-bold text-[var(--color-card-foreground)]">
                    Indoor Air Hacks
                  </h4>
                  <p className="mt-1 text-xs text-[var(--color-muted-foreground)]">
                    DIY purification, smart sealing, and indoor air management.
                  </p>
                </div>
              </Link>

              <Link
                href={ROUTES.ALTERNATIVES}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 shadow-xs transition hover:border-[var(--color-primary)] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-amber-100 p-2 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                      <Leaf className="h-5 w-5" />
                    </span>
                    <ArrowRight className="h-4 w-4 text-[var(--color-muted-foreground)] transition group-hover:translate-x-1" />
                  </div>
                  <h4 className="mt-3 font-bold text-[var(--color-card-foreground)]">
                    Sustainable Choices
                  </h4>
                  <p className="mt-1 text-xs text-[var(--color-muted-foreground)]">
                    Direct replacements for high-emission winter heating and commuting.
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
