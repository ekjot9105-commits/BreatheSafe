/**
 * @fileoverview Complete accessible form for configuring user and household lifestyle parameters.
 */
'use client';

import React, { useState, useEffect } from 'react';
import { UserCheck, Plus, Trash2 } from 'lucide-react';
import { useUserProfile } from '../hooks/use-user-profile';
import { HealthCondition, CommuteType, CookingFuel } from '@/modules/user-profile/domain/entities';
import type { UserProfile, FamilyMember } from '@/modules/user-profile/domain/entities';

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

  const addMember = () => {
    setFamilyMembers([
      ...familyMembers,
      { name: `Member ${familyMembers.length + 1}`, age: 30, healthConditions: [HealthCondition.NONE] },
    ]);
  };

  const removeMember = (index: number) => {
    setFamilyMembers(familyMembers.filter((_, i) => i !== index));
  };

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

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-card-foreground)]">
            Household Members &amp; Vulnerabilities
          </span>
          <button
            type="button"
            onClick={addMember}
            className="inline-flex items-center gap-1 text-xs font-bold text-[var(--color-primary)] hover:underline"
          >
            <Plus className="h-3.5 w-3.5" /> Add Member
          </button>
        </div>

        {familyMembers.map((member, idx) => (
          <div key={idx} className="flex items-center gap-3 rounded-2xl bg-[var(--color-muted)] p-3 text-sm">
            <span className="font-semibold text-xs text-[var(--color-muted-foreground)]">#{idx + 1}</span>
            <input
              type="text"
              value={member.name}
              onChange={(e) => {
                const next = [...familyMembers];
                next[idx] = { ...member, name: e.target.value };
                setFamilyMembers(next);
              }}
              placeholder="Name"
              className="w-1/3 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] p-1.5 text-xs"
            />
            <input
              type="number"
              value={member.age}
              onChange={(e) => {
                const next = [...familyMembers];
                next[idx] = { ...member, age: parseInt(e.target.value) || 0 };
                setFamilyMembers(next);
              }}
              placeholder="Age"
              className="w-16 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] p-1.5 text-xs text-center"
            />
            <select
              value={member.healthConditions[0] || HealthCondition.NONE}
              onChange={(e) => {
                const next = [...familyMembers];
                next[idx] = { ...member, healthConditions: [e.target.value as HealthCondition] };
                setFamilyMembers(next);
              }}
              className="flex-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] p-1.5 text-xs"
            >
              <option value={HealthCondition.NONE}>No respiratory issue</option>
              <option value={HealthCondition.ASTHMA}>Asthma</option>
              <option value={HealthCondition.COPD}>COPD</option>
              <option value={HealthCondition.ALLERGIES}>Allergies</option>
              <option value={HealthCondition.HEART_DISEASE}>Cardiovascular</option>
            </select>
            <button
              type="button"
              onClick={() => removeMember(idx)}
              className="text-red-500 hover:text-red-700"
              aria-label={`Remove ${member.name}`}
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      <button
        type="submit"
        className="w-full rounded-2xl bg-[var(--color-primary)] py-3.5 text-sm font-bold text-white shadow transition hover:opacity-95"
      >
        Save Profile &amp; Calibrate Recommendations
      </button>
    </form>
  );
}
