/**
 * @fileoverview Lifestyle parameters form controls for household size, commute mode, and fuel type.
 */
'use client';

import React from 'react';
import { CommuteType, CookingFuel } from '@/modules/user-profile/domain/entities';

export interface HouseholdSettingsProps {
  readonly householdSize: number;
  readonly setHouseholdSize: (val: number) => void;
  readonly commuteType: CommuteType;
  readonly setCommuteType: (val: CommuteType) => void;
  readonly cookingFuel: CookingFuel;
  readonly setCookingFuel: (val: CookingFuel) => void;
}

export function HouseholdSettings({
  householdSize,
  setHouseholdSize,
  commuteType,
  setCommuteType,
  cookingFuel,
  setCookingFuel,
}: HouseholdSettingsProps): React.JSX.Element {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <div>
        <label
          htmlFor="household-size"
          className="block text-xs font-bold uppercase tracking-wider text-[var(--color-muted-foreground)]"
        >
          Household Size
        </label>
        <input
          id="household-size"
          type="number"
          min={1}
          max={20}
          value={householdSize}
          onChange={(e) => setHouseholdSize(parseInt(e.target.value) || 1)}
          className="mt-1 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-3 text-sm"
        />
      </div>
      <div>
        <label
          htmlFor="commute-type"
          className="block text-xs font-bold uppercase tracking-wider text-[var(--color-muted-foreground)]"
        >
          Commute Mode
        </label>
        <select
          id="commute-type"
          value={commuteType}
          onChange={(e) => setCommuteType(e.target.value as CommuteType)}
          className="mt-1 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-3 text-sm"
        >
          <option value={CommuteType.CAR}>Personal Car</option>
          <option value={CommuteType.PUBLIC_TRANSIT}>Public Transit (Metro/Bus)</option>
          <option value={CommuteType.BICYCLE}>Bicycle</option>
          <option value={CommuteType.WALKING}>Walking</option>
          <option value={CommuteType.WORK_FROM_HOME}>Remote / Work from home</option>
        </select>
      </div>
      <div>
        <label
          htmlFor="cooking-fuel"
          className="block text-xs font-bold uppercase tracking-wider text-[var(--color-muted-foreground)]"
        >
          Primary Fuel
        </label>
        <select
          id="cooking-fuel"
          value={cookingFuel}
          onChange={(e) => setCookingFuel(e.target.value as CookingFuel)}
          className="mt-1 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-3 text-sm"
        >
          <option value={CookingFuel.LPG}>LPG Cylinder</option>
          <option value={CookingFuel.ELECTRIC}>Induction / Electric</option>
          <option value={CookingFuel.PIPED_GAS}>Piped Natural Gas (PNG)</option>
          <option value={CookingFuel.BIOMASS}>Biomass / Wood</option>
        </select>
      </div>
    </div>
  );
}
