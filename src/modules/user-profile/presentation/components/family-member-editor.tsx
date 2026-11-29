/**
 * @fileoverview Sub-form editor for managing household family members and respiratory sensitivities.
 */
'use client';

import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { HealthCondition } from '@/modules/user-profile/domain/entities';
import type { FamilyMember } from '@/modules/user-profile/domain/entities';

export interface FamilyMemberEditorProps {
  readonly members: readonly FamilyMember[];
  readonly onChange: (members: FamilyMember[]) => void;
}

export function FamilyMemberEditor({
  members,
  onChange,
}: FamilyMemberEditorProps): React.JSX.Element {
  const addMember = () => {
    onChange([
      ...members,
      {
        name: `Member ${members.length + 1}`,
        age: 30,
        healthConditions: [HealthCondition.NONE],
      },
    ]);
  };

  const removeMember = (index: number) => {
    onChange(members.filter((_, i) => i !== index));
  };

  const updateMember = (index: number, updated: FamilyMember) => {
    const next = [...members];
    next[index] = updated;
    onChange(next);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-card-foreground)]">
          Household Members &amp; Respiratory Vulnerabilities
        </span>
        <button
          type="button"
          onClick={addMember}
          className="inline-flex items-center gap-1 text-xs font-bold text-[var(--color-primary)] hover:underline"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" /> Add Member
        </button>
      </div>

      {members.map((member, idx) => (
        <div
          key={`member-${idx}-${member.name}`}
          className="flex items-center gap-3 rounded-2xl bg-[var(--color-muted)] p-3 text-sm"
        >
          <span className="font-semibold text-xs text-[var(--color-muted-foreground)]">
            #{idx + 1}
          </span>
          <input
            type="text"
            value={member.name}
            onChange={(e) => updateMember(idx, { ...member, name: e.target.value })}
            placeholder="Name"
            aria-label={`Family member ${idx + 1} name`}
            className="w-1/3 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] p-1.5 text-xs"
          />
          <input
            type="number"
            min={0}
            max={120}
            value={member.age}
            onChange={(e) => updateMember(idx, { ...member, age: parseInt(e.target.value) || 0 })}
            placeholder="Age"
            aria-label={`Family member ${idx + 1} age`}
            className="w-16 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] p-1.5 text-xs text-center"
          />
          <select
            value={member.healthConditions[0] || HealthCondition.NONE}
            onChange={(e) =>
              updateMember(idx, {
                ...member,
                healthConditions: [e.target.value as HealthCondition],
              })
            }
            aria-label={`Family member ${idx + 1} respiratory condition`}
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
            aria-label={`Remove member ${member.name}`}
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}
