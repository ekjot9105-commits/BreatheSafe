/**
 * @fileoverview Accessible search bar component for querying city air quality.
 */
'use client';

import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';

export interface LocationSearchProps {
  readonly onSearch: (city: string) => void;
  readonly initialCity?: string;
  readonly loading?: boolean;
}

export function LocationSearch({
  onSearch,
  initialCity = '',
  loading = false,
}: LocationSearchProps): React.JSX.Element {
  const [city, setCity] = useState(initialCity);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-xl mx-auto" role="search">
      <label htmlFor="city-search-input" className="sr-only">
        Search city or region
      </label>
      <div className="relative flex items-center shadow-sm">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-[var(--color-muted-foreground)]">
          <MapPin className="h-5 w-5" aria-hidden="true" />
        </div>
        <input
          id="city-search-input"
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city (e.g., Delhi, London, New York)..."
          disabled={loading}
          className="w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] py-4 pl-12 pr-32 text-base text-[var(--color-foreground)] placeholder-[var(--color-muted-foreground)] transition focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20"
        />
        <button
          type="submit"
          disabled={loading || !city.trim()}
          className="absolute right-2 inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          <span>{loading ? 'Searching...' : 'Search'}</span>
        </button>
      </div>
    </form>
  );
}
