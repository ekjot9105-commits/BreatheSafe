/**
 * @fileoverview Impact Dashboard component providing visual metrics and localized calculator.
 */
'use client';

import React from 'react';
import { AiRecommendationPanel } from '@/modules/ai-advisor/presentation/components/ai-recommendation-panel';
import { ImpactMetricCard } from './impact-metric-card';
import { CommunityHub } from './community-hub';
import type { ImpactMetric } from '@/modules/ai-advisor/domain/entities';

export function ImpactDashboard(): React.JSX.Element {
  return (
    <div className="space-y-8">
      <AiRecommendationPanel<ImpactMetric>
        title="Environmental & Health Impact"
        description="Clearly explaining the direct impact of your community's daily choices on urban smog reduction and respiratory health."
        endpoint="/api/ai/impact"
        renderItem={(metric, index) => <ImpactMetricCard metric={metric} index={index} />}
        gridClass="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      />

      <CommunityHub />
    </div>
  );
}
