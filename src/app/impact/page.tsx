/**
 * @fileoverview Quantified environmental and health impact page.
 */
'use client';

import React from 'react';
import { ImpactDashboard } from '@/modules/impact/presentation/components/impact-dashboard';

export default function ImpactPage(): React.JSX.Element {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <ImpactDashboard />
    </div>
  );
}
