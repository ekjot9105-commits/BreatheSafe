/**
 * @fileoverview Generic reusable panel for displaying AI-generated recommendations.
 */
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Sparkles, RefreshCw, AlertTriangle, ArrowLeft } from 'lucide-react';
import { useAiAdvisor } from '../hooks/use-ai-advisor';
import { LoadingSkeleton } from '@/shared/components/loading-skeleton';
import { ErrorDisplay } from '@/shared/components/error-display';
import { loadProfile } from '@/modules/user-profile/infrastructure/local-storage-repo';
import type { AirQualityReading } from '@/modules/air-quality/domain/entities';
import type { AiRecommendationRequest } from '@/modules/ai-advisor/domain/entities';
import { ROUTES } from '@/shared/constants/app';

export interface AiRecommendationPanelProps<T> {
  readonly title: string;
  readonly description: string;
  readonly endpoint: string;
  readonly renderItem: (item: T, index: number) => React.ReactNode;
  readonly gridClass?: string;
}

export function AiRecommendationPanel<T>({
  title,
  description,
  endpoint,
  renderItem,
  gridClass = 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3',
}: AiRecommendationPanelProps<T>): React.JSX.Element {
  const { data, loading, error, generate } = useAiAdvisor<T>(endpoint);
  const [reading, setReading] = useState<AirQualityReading | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = sessionStorage.getItem('breathe-safe-current-reading');
      let targetReading: AirQualityReading;

      if (stored) {
        try {
          targetReading = JSON.parse(stored);
        } catch {
          targetReading = {
            location: 'New Delhi',
            aqi: 220,
            severity: 'very-unhealthy',
            dominantPollutant: 'pm25',
            pollutants: [],
            coordinates: { latitude: 28.6139, longitude: 77.209 },
            healthRecommendation: 'Wear N95 mask outdoors, keep windows closed, and run HEPA purifier.',
            timestamp: new Date().toISOString(),
          };
        }
      } else {
        targetReading = {
          location: 'New Delhi',
          aqi: 220,
          severity: 'very-unhealthy',
          dominantPollutant: 'pm25',
          pollutants: [],
          coordinates: { latitude: 28.6139, longitude: 77.209 },
          healthRecommendation: 'Wear N95 mask outdoors, keep windows closed, and run HEPA purifier.',
          timestamp: new Date().toISOString(),
        };
      }

      const timer = setTimeout(() => {
        setReading(targetReading);
      }, 0);

      const profile = loadProfile();
      const req: AiRecommendationRequest = {
        city: targetReading.location,
        aqi: targetReading.aqi,
        severity: targetReading.severity,
        dominantPollutant: targetReading.dominantPollutant,
        userProfile: profile
          ? {
              householdSize: profile.householdSize,
              commuteType: profile.commuteType,
              cookingFuel: profile.cookingFuel,
              healthConditions: profile.familyMembers.flatMap((m) => m.healthConditions),
            }
          : undefined,
      };

      generate(req);
      return () => clearTimeout(timer);
    }
  }, [generate]);

  const handleManualGenerate = () => {
    const targetReading = reading || {
      location: 'New Delhi',
      aqi: 220,
      severity: 'very-unhealthy',
      dominantPollutant: 'pm25',
    };

    const profile = loadProfile();
    const req: AiRecommendationRequest = {
      city: targetReading.location,
      aqi: targetReading.aqi,
      severity: targetReading.severity,
      dominantPollutant: targetReading.dominantPollutant,
      userProfile: profile
        ? {
            householdSize: profile.householdSize,
            commuteType: profile.commuteType,
            cookingFuel: profile.cookingFuel,
            healthConditions: profile.familyMembers.flatMap((m) => m.healthConditions),
          }
        : undefined,
    };

    generate(req);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link
            href={ROUTES.HOME}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-muted-foreground)] hover:text-[var(--color-primary)] mb-2"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Dashboard
          </Link>
          <h1 className="text-3xl font-extrabold tracking-tight text-[var(--color-card-foreground)]">
            {title}
          </h1>
          <p className="mt-1 text-sm text-[var(--color-muted-foreground)] max-w-2xl">
            {description}
          </p>
        </div>

        <button
          type="button"
          onClick={handleManualGenerate}
          disabled={loading}
          className="inline-flex items-center gap-2 self-start rounded-2xl bg-[var(--color-primary)] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:opacity-90 disabled:opacity-50"
        >
          {loading ? (
            <RefreshCw className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
          <span>{loading ? 'Synthesizing...' : 'Regenerate Plan'}</span>
        </button>
      </div>

      {!reading && !data && !loading && (
        <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6 text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/20 dark:text-amber-200">
          <div className="flex items-center gap-2 font-bold">
            <AlertTriangle className="h-5 w-5 text-amber-600" />
            <span>No location telemetry detected</span>
          </div>
          <p className="mt-1 text-sm">
            Visit the dashboard to check your city&apos;s AQI or click &quot;Regenerate Plan&quot; to test with default high-smog baseline parameters.
          </p>
        </div>
      )}

      {loading && <LoadingSkeleton lines={6} className="py-8" />}

      {error && <ErrorDisplay message={error} onRetry={handleManualGenerate} />}

      {data && !loading && (
        <div
          role="region"
          aria-live="polite"
          className={`${gridClass} animate-in fade-in duration-300`}
        >
          {data.map((item, index) => (
            <React.Fragment key={index}>{renderItem(item, index)}</React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
