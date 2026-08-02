import { useCallback, useEffect, useRef, useState } from 'react';
import type { ExchangeRateApiResponse, FetchStatus, RateSnapshot } from '@/types/currency';

const API_ENDPOINT = 'https://open.er-api.com/v6/latest/USD';

interface UseCurrencyDataResult {
  snapshot: RateSnapshot | null;
  status: FetchStatus;
  error: string | null;
  refresh: () => void;
}

/**
 * Fetches live mid-market rates once on mount, normalises them into a
 * `RateSnapshot`, and exposes a manual `refresh` for retry affordances.
 * Rates live entirely in memory for the session — conversions are computed
 * client-side against this single snapshot.
 */
export function useCurrencyData(): UseCurrencyDataResult {
  const [snapshot, setSnapshot] = useState<RateSnapshot | null>(null);
  const [status, setStatus] = useState<FetchStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const requestId = useRef(0);

  const fetchRates = useCallback(async () => {
    const currentRequest = ++requestId.current;
    setStatus('loading');
    setError(null);

    try {
      const response = await fetch(API_ENDPOINT);
      if (!response.ok) {
        throw new Error(`Network responded with ${response.status}`);
      }

      const payload = (await response.json()) as ExchangeRateApiResponse;

      if (payload.result !== 'success') {
        throw new Error(payload['error-type'] ?? 'Unknown API error');
      }

      if (currentRequest !== requestId.current) return;

      const codes = Object.keys(payload.rates).sort((a, b) => a.localeCompare(b));

      setSnapshot({
        baseCode: payload.base_code,
        rates: payload.rates,
        codes,
        lastUpdatedUtc: payload.time_last_update_utc,
        lastUpdatedUnix: payload.time_last_update_unix,
        nextUpdateUnix: payload.time_next_update_unix,
      });
      setStatus('success');
    } catch (err) {
      if (currentRequest !== requestId.current) return;
      setError(err instanceof Error ? err.message : 'Failed to fetch exchange rates.');
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    void fetchRates();
  }, [fetchRates]);

  return { snapshot, status, error, refresh: fetchRates };
}
