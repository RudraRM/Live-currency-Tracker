import { getCurrencyMeta } from '@/data/currencyMeta';
import { formatRate } from '@/lib/format';
import type { RateSnapshot } from '@/types/currency';

const FEATURED = ['EUR', 'GBP', 'JPY', 'AUD', 'CAD', 'CHF', 'CNY', 'INR', 'SGD', 'AED', 'BRL', 'ZAR'];

interface RateTickerProps {
  snapshot: RateSnapshot;
}

/** Scrolling marquee of live pairs against the API base — a "decentralized swap board" preview. */
export function RateTicker({ snapshot }: RateTickerProps) {
  const pairs = FEATURED.filter((code) => code in snapshot.rates);
  const loop = [...pairs, ...pairs];

  return (
    <div className="relative w-full overflow-hidden border-y border-white/[0.06] bg-white/[0.02] py-3.5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-void-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-void-950 to-transparent" />

      <div className="animate-marquee flex w-max items-center gap-8" aria-hidden="true">
        {loop.map((code, index) => {
          const meta = getCurrencyMeta(code);
          const rate = snapshot.rates[code];
          return (
            <span key={`${code}-${index}`} className="flex items-center gap-2 whitespace-nowrap text-sm">
              <span>{meta.flag}</span>
              <span className="font-semibold text-white/70">
                {snapshot.baseCode}/{code}
              </span>
              <span className="tabular font-medium text-flux-cyan">{rate !== undefined ? formatRate(rate) : '—'}</span>
            </span>
          );
        })}
      </div>
      <span className="sr-only">Live exchange rate ticker, base currency {snapshot.baseCode}</span>
    </div>
  );
}
