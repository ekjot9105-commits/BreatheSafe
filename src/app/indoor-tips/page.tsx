/**
 * @fileoverview Indoor air quality hacks and purification page.
 */
'use client';

import React from 'react';
import { AiRecommendationPanel } from '@/modules/ai-advisor/presentation/components/ai-recommendation-panel';
import { IndoorTipCard } from '@/modules/ai-advisor/presentation/components/indoor-tip-card';
import type { IndoorTip } from '@/modules/ai-advisor/domain/entities';

export default function IndoorTipsPage(): React.JSX.Element {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <AiRecommendationPanel<IndoorTip>
        title="Indoor Air Quality Hacks"
        description="Affordable DIY HEPA filtration, targeted ventilation timing, and natural purification tactics tailored to severe smog."
        endpoint="/api/ai/indoor-tips"
        renderItem={(tip) => <IndoorTipCard tip={tip} />}
        gridClass="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      />
    </div>
  );
}
