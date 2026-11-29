/**
 * @fileoverview Generic client hook for invoking Gemini AI recommendation endpoints.
 * Adds stale-while-revalidate-free client caching so revisiting a page renders
 * instantly without re-calling the AI, plus request cancellation. `force` bypasses
 * the cache for explicit "Regenerate" actions. Reduces loading time + AI cost.
 */
'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import type { AiRecommendationRequest } from '@/modules/ai-advisor/domain/entities';
import { TtlCache } from '@/shared/lib/cache';
import { CACHE_TTL_MS } from '@/shared/constants/app';

/** Fallback message when the AI endpoint returns an error. */
const DEFAULT_AI_ERROR = 'Failed to generate recommendations';

/** Fallback message for non-Error throwables. */
const UNKNOWN_AI_ERROR = 'An unexpected error occurred while communicating with AI';

/**
 * Shared in-memory cache of AI results keyed by endpoint + serialized request.
 * Module-scoped so it survives client-side navigation between pages.
 */
const aiResultCache = new TtlCache<unknown[]>(CACHE_TTL_MS);

/** Builds a stable cache key for an endpoint + request pair. */
function aiCacheKey(endpoint: string, request: AiRecommendationRequest): string {
  return `${endpoint}::${JSON.stringify(request)}`;
}

export interface UseAiAdvisorReturn<T> {
  readonly data: T[] | null;
  readonly loading: boolean;
  readonly error: string | null;
  readonly generate: (request: AiRecommendationRequest, force?: boolean) => Promise<void>;
}

export function useAiAdvisor<T>(endpoint: string): UseAiAdvisorReturn<T> {
  const [data, setData] = useState<T[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(
    () => () => {
      abortRef.current?.abort();
    },
    [],
  );

  const generate = useCallback(
    async (request: AiRecommendationRequest, force = false) => {
      const key = aiCacheKey(endpoint, request);
      setError(null);

      // Serve fresh cached data instantly; no network + no AI re-call on revisit.
      const cached = force ? undefined : (aiResultCache.get(key) as T[] | undefined);
      if (cached) {
        setData(cached);
        setLoading(false);
        return;
      }

      setLoading(true);

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(request),
          signal: controller.signal,
        });

        const json = await response.json();

        if (!response.ok || !json.success) {
          throw new Error(json.error?.message || DEFAULT_AI_ERROR);
        }

        const result = (json.data ?? []) as T[];
        setData(result);
        aiResultCache.set(key, result as unknown[]);
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
        setData(null);
        setError(err instanceof Error ? err.message : UNKNOWN_AI_ERROR);
      } finally {
        if (abortRef.current === controller) {
          abortRef.current = null;
          setLoading(false);
        }
      }
    },
    [endpoint],
  );

  return { data, loading, error, generate };
}
