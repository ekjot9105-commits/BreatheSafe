/**
 * @fileoverview Generic client hook for invoking Gemini AI recommendation endpoints.
 */
'use client';

import { useState, useCallback } from 'react';
import type { AiRecommendationRequest } from '@/modules/ai-advisor/domain/entities';

export interface UseAiAdvisorReturn<T> {
  readonly data: T[] | null;
  readonly loading: boolean;
  readonly error: string | null;
  readonly generate: (request: AiRecommendationRequest) => Promise<void>;
}

export function useAiAdvisor<T>(endpoint: string): UseAiAdvisorReturn<T> {
  const [data, setData] = useState<T[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const generate = useCallback(
    async (request: AiRecommendationRequest) => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(request),
        });

        const json = await response.json();

        if (!response.ok || !json.success) {
          throw new Error(json.error?.message || 'Failed to generate recommendations');
        }

        setData(json.data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'An unexpected error occurred while communicating with AI',
        );
      } finally {
        setLoading(false);
      }
    },
    [endpoint],
  );

  return { data, loading, error, generate };
}
