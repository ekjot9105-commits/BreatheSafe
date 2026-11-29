/**
 * @fileoverview Main landing and dashboard page for the BreatheSafe application.
 */

import React from 'react';
import type { Metadata } from 'next';
import { AqiDashboard } from '@/modules/air-quality/presentation/components/aqi-dashboard';
import { ProfileForm } from '@/modules/user-profile/presentation/components/profile-form';

export const metadata: Metadata = {
  title: 'BreatheSafe — Live Smog & Air Quality AI Assistant',
  description:
    'Navigate severe winter smog with live real-time AQI tracking and GenAI-powered low-emission routines.',
};

export default function HomePage(): React.JSX.Element {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      {/* Hero section */}
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-bold text-blue-700 dark:border-blue-900/40 dark:bg-blue-950/40 dark:text-blue-300">
          <span>❄️ Winter Smog Mitigation Assistant</span>
        </div>
        <h1 className="text-4xl font-black tracking-tight text-[var(--color-foreground)] sm:text-5xl lg:text-6xl">
          Breathe Safer, <span className="text-[var(--color-primary)]">Live Smarter</span>
        </h1>
        <p className="text-base sm:text-lg text-[var(--color-muted-foreground)] leading-relaxed">
          Real-time ground-station telemetry combined with Google Gemini 2.0 Flash to protect
          vulnerable families, optimize low-emission schedules, and quantify clean-air choices.
        </p>
      </section>

      {/* Primary Dashboard */}
      <AqiDashboard />

      {/* Household & Family Profile */}
      <section className="pt-8 border-t border-[var(--color-border)]">
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold text-[var(--color-foreground)]">
            Personalize for Your Family
          </h2>
          <p className="text-sm text-[var(--color-muted-foreground)]">
            Tailor AI recommendations to vulnerable children, elderly, or asthma conditions.
          </p>
        </div>
        <ProfileForm />
      </section>
    </div>
  );
}
