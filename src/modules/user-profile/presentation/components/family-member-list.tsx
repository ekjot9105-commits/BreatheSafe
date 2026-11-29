/**
 * @fileoverview Card rendering list of household members and their respiratory risk factors.
 */

import React from 'react';
import { HeartPulse, User } from 'lucide-react';
import type { FamilyMember } from '@/modules/user-profile/domain/entities';

export interface FamilyMemberListProps {
  readonly members: readonly FamilyMember[];
}

export function FamilyMemberList({ members }: FamilyMemberListProps): React.JSX.Element {
  if (members.length === 0) {
    return (
      <p className="text-sm text-[var(--color-muted-foreground)]">No family members registered.</p>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2" role="list">
      {members.map((m, idx) => (
        <div
          key={`${m.name}-${m.age}-${idx}`}
          role="listitem"
          className="flex items-center justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 shadow-xs"
        >
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-blue-100 p-2.5 text-[var(--color-primary)] dark:bg-blue-950">
              <User className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <div className="font-bold text-sm text-[var(--color-card-foreground)]">{m.name}</div>
              <div className="text-xs text-[var(--color-muted-foreground)]">{m.age} years old</div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700 dark:bg-red-950/40 dark:text-red-300">
            <HeartPulse className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{m.healthConditions.join(', ') || 'Healthy'}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
