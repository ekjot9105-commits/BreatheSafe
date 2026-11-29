/**
 * @fileoverview Unit tests for useAiAdvisor caching + cancellation.
 * Verifies cached results render instantly without re-calling the AI, `force` bypasses cache.
 */
import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { useAiAdvisor } from '@/modules/ai-advisor/presentation/hooks/use-ai-advisor';
import type { AiRecommendationRequest, DailyRoutine } from '@/modules/ai-advisor/domain/entities';

const REQUEST: AiRecommendationRequest = {
  city: 'London',
  aqi: 42,
  severity: 'good',
  dominantPollutant: 'pm25',
};

const SAMPLE_ROUTINES: DailyRoutine[] = [
  {
    time: '07:00 AM',
    activity: 'Indoor stretch',
    description: 'Keep windows sealed.',
    emissionLevel: 'low',
    tip: 'Check AQI.',
  },
];

function okResponse(data: unknown): Response {
  return { ok: true, json: async () => ({ success: true, data }) } as Response;
}

describe('useAiAdvisor', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(okResponse(SAMPLE_ROUTINES)));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('caches results so revisiting does not re-call the AI, and `force` regenerates', async () => {
    const fetchMock = global.fetch as unknown as ReturnType<typeof vi.fn>;
    const { result } = renderHook(() => useAiAdvisor<DailyRoutine>('/api/ai/routines'));

    await act(async () => {
      await result.current.generate(REQUEST);
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(result.current.data).toEqual(SAMPLE_ROUTINES);
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();

    fetchMock.mockClear();

    // Cache hit: no network, instant data.
    await act(async () => {
      await result.current.generate(REQUEST);
    });
    expect(fetchMock).not.toHaveBeenCalled();
    expect(result.current.data).toEqual(SAMPLE_ROUTINES);
    expect(result.current.loading).toBe(false);

    // `force` bypasses cache and revalidates.
    await act(async () => {
      await result.current.generate(REQUEST, true);
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(result.current.data).toEqual(SAMPLE_ROUTINES);
  });

  it('sets error and clears data on failure when not cached', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({ success: false, error: { message: 'boom' } }),
      }),
    );
    const { result } = renderHook(() => useAiAdvisor<DailyRoutine>('/api/ai/routines-fail'));

    await act(async () => {
      await result.current.generate({ ...REQUEST, city: 'Err' });
    });

    expect(result.current.data).toBeNull();
    expect(result.current.error).toBe('boom');
    expect(result.current.loading).toBe(false);
  });
});
