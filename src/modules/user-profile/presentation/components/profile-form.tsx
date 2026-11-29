/**
 * @fileoverview Complete accessible form for configuring user and household lifestyle parameters.
 */
'use client';

import React, { useState, useEffect } from 'react';
import { UserCheck } from 'lucide-react';
import { useUserProfile } from '../hooks/use-user-profile';
import { CommuteType, CookingFuel } from '@/modules/user-profile/domain/entities';
import type { UserProfile, FamilyMember } from '@/modules/user-profile/domain/entities';
import { FamilyMemberEditor } from './family-member-editor';

export function ProfileForm(): React.JSX.Element {
  const { profile, updateProfile, loading } = useUserProfile();
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [householdSize, setHouseholdSize] = useState(2);
  const [commuteType, setCommuteType] = useState<CommuteType>(CommuteType.PUBLIC_TRANSIT);
  const [cookingFuel, setCookingFuel] = useState<CookingFuel>(CookingFuel.LPG);
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    if (profile) {
      const timer = setTimeout(() => {
        setName(profile.name);
        setCity(profile.city);
        setHouseholdSize(profile.householdSize);
        setCommuteType(profile.commuteType);
        setCookingFuel(profile.cookingFuel);
        setFamilyMembers([...profile.familyMembers]);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [profile]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newProfile: UserProfile = {
      name,
      city,
      householdSize,
      commuteType,
      cookingFuel,
      familyMembers,
      createdAt: new Date().toISOString(),
    };
    updateProfile(newProfile);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 4000);
  };

  if (loading) return <div className="p-4 text-center">Loading profile...</div>;

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-8 shadow-sm">
      <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4">
        <div>
          <h2 className="text-xl font-bold text-[var(--color-card-foreground)]">Family &amp; Community Profile</h2>
          <p className="text-xs text-[var(--color-muted-foreground)]">Enables personalized AI routines tailored to vulnerable members.</p>
        </div>
        {savedSuccess && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
            <UserCheck className="h-4 w-4" /> Saved!
          </span>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="user-name" className="block text-xs font-bold uppercase tracking-wider text-[var(--color-muted-foreground)]">
            Primary Contact Name
          </label>
          <input
            id="user-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Alex Johnson"
            className="mt-1 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-3 text-sm"
          />
        </div>
        <div>
          <label htmlFor="user-city" className="block text-xs font-bold uppercase tracking-wider text-[var(--color-muted-foreground)]">
            Home City
          </label>
          <input
            id="user-city"
            type="text"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g., New Delhi"
            className="mt-1 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-3 text-sm"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="household-size" className="block text-xs font-bold uppercase tracking-wider text-[var(--color-muted-foreground)]">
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
          <label htmlFor="commute-type" className="block text-xs font-bold uppercase tracking-wider text-[var(--color-muted-foreground)]">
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
          <label htmlFor="cooking-fuel" className="block text-xs font-bold uppercase tracking-wider text-[var(--color-muted-foreground)]">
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

      <FamilyMemberEditor members={familyMembers} onChange={setFamilyMembers} />

      <button
        type="submit"
        className="w-full rounded-2xl bg-[var(--color-primary)] py-3.5 text-sm font-bold text-white shadow transition hover:opacity-95"
      >
        Save Profile &amp; Calibrate Recommendations
      </button>
    </form>
  );
}
