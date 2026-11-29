/**
 * @fileoverview Low-emission daily routines page powered by Gemini AI.
 */
'use client';

import React from 'react';
import { AiRecommendationPanel } from '@/modules/ai-advisor/presentation/components/ai-recommendation-panel';
import { RoutineCard } from '@/modules/ai-advisor/presentation/components/routine-card';
import type { DailyRoutine } from '@/modules/ai-advisor/domain/entities';

export default function RoutinesPage(): React.JSX.Element {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <AiRecommendationPanel<DailyRoutine>
        title="Low-Emission Daily Routines"
        description="Personalized 24-hour schedules avoiding peak inversion smog hours while lowering household particulate emissions."
        endpoint="/api/ai/routines"
        renderItem={(routine) => <RoutineCard routine={routine} />}
        gridClass="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      />
    </div>
  );
}
