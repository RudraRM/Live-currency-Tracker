import { useCallback, useMemo, useState } from 'react';
import type { RateSnapshot } from '@/types/currency';
import { useLocalStorage } from '@/hooks/useLocalStorage';

const STORAGE_KEY = 'flux.currencyPair.v1';
const DEFAULT_PAIR = { from: 'USD', to: 'EUR' };

interface StoredPair {
  from: string;
  to: string;
}

/**
 * Owns the from/to/amount UI state, persists the selected pair to
 * localStorage, and derives the converted total from the in-memory rate
 * snapshot: (amount / rate[from]) * rate[to] — i.e. amount expressed in the
 * API's USD base, then re-priced into the target currency.
 */
export function useCurrencyConverter(snapshot: RateSnapshot | null) {
  const [pair, setPair] = useLocalStorage<StoredPair>(STORAGE_KEY, DEFAULT_PAIR);
  const [amountInput, setAmountInput] = useState('1');
  const [flipCount, setFlipCount] = useState(0);

  const codes = snapshot?.codes ?? [];

  const fromCode = codes.includes(pair.from) ? pair.from : codes[0] ?? DEFAULT_PAIR.from;
  const toCode = codes.includes(pair.to) && pair.to !== fromCode ? pair.to : (codes.find((c) => c !== fromCode) ?? DEFAULT_PAIR.to);

  const setFromCode = useCallback(
    (code: string) => {
      setPair((prev) => ({ from: code, to: code === prev.to ? prev.from : prev.to }));
    },
    [setPair],
  );

  const setToCode = useCallback(
    (code: string) => {
      setPair((prev) => ({ to: code, from: code === prev.from ? prev.to : prev.from }));
    },
    [setPair],
  );

  const swap = useCallback(() => {
    setPair((prev) => ({ from: prev.to, to: prev.from }));
    setFlipCount((n) => n + 1);
  }, [setPair]);

  const numericAmount = useMemo(() => {
    const parsed = Number.parseFloat(amountInput);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  }, [amountInput]);

  const rateFrom = snapshot?.rates[fromCode] ?? 0;
  const rateTo = snapshot?.rates[toCode] ?? 0;

  const convertedAmount = useMemo(() => {
    if (!rateFrom || !rateTo) return 0;
    return (numericAmount / rateFrom) * rateTo;
  }, [numericAmount, rateFrom, rateTo]);

  const pairRate = rateFrom && rateTo ? rateTo / rateFrom : 0;

  return {
    fromCode,
    toCode,
    setFromCode,
    setToCode,
    swap,
    flipCount,
    amountInput,
    setAmountInput,
    numericAmount,
    convertedAmount,
    pairRate,
  };
}
