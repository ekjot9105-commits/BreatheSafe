/**
 * @fileoverview Sustainable alternatives page tailored to urban winter pollution.
 */
'use client';

import React from 'react';
import { AiRecommendationPanel } from '@/modules/ai-advisor/presentation/components/ai-recommendation-panel';
import { AlternativeCard } from '@/modules/ai-advisor/presentation/components/alternative-card';
import type { SustainableAlternative } from '@/modules/ai-advisor/domain/entities';

export default function AlternativesPage(): React.JSX.Element {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <AiRecommendationPanel<SustainableAlternative>
        title="Sustainable Alternatives"
        description="Actionable replacements for high-emission heating, commuting, and cooking choices to protect community clean air."
        endpoint="/api/ai/alternatives"
        renderItem={(alternative) => <AlternativeCard alternative={alternative} />}
        gridClass="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      />
    </div>
  );
}
