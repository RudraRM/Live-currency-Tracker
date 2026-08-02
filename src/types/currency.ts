/**
 * Response shape of the ExchangeRate-API keyless ("open access") v6 endpoint.
 * https://open.er-api.com/v6/latest/USD
 */
export interface ExchangeRateApiSuccess {
  result: 'success';
  provider: string;
  documentation: string;
  terms_of_use: string;
  time_last_update_unix: number;
  time_last_update_utc: string;
  time_next_update_unix: number;
  time_next_update_utc: string;
  base_code: string;
  rates: Record<string, number>;
}

export interface ExchangeRateApiError {
  result: 'error';
  'error-type': string;
}

export type ExchangeRateApiResponse = ExchangeRateApiSuccess | ExchangeRateApiError;

/** Normalised, in-memory snapshot the whole UI reads from. */
export interface RateSnapshot {
  baseCode: string;
  rates: Readonly<Record<string, number>>;
  /** Sorted list of every currency code present in `rates`. */
  codes: readonly string[];
  lastUpdatedUtc: string;
  lastUpdatedUnix: number;
  nextUpdateUnix: number;
}

export interface CurrencyMeta {
  code: string;
  name: string;
  flag: string;
}

export type FetchStatus = 'idle' | 'loading' | 'success' | 'error';
