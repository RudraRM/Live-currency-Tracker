import { motion } from 'framer-motion';
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber';
import { formatAmount, formatRate } from '@/lib/format';
import { getCurrencyMeta } from '@/data/currencyMeta';

interface ConvertedOutputProps {
  amount: number;
  toCode: string;
  fromCode: string;
  rate: number;
}

export function ConvertedOutput({ amount, toCode, fromCode, rate }: ConvertedOutputProps) {
  const animated = useAnimatedNumber(amount);
  const meta = getCurrencyMeta(toCode);

  return (
    <motion.div
      layout
      className="relative overflow-hidden rounded-2xl border border-flux-cyan/25 bg-gradient-to-br from-flux-cyan/10 via-flux-violet/5 to-transparent p-5 sm:p-6"
    >
      <div className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full bg-flux-cyan/20 blur-3xl" />
      <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/40">Converted amount</span>

      <div className="mt-1.5 flex items-baseline gap-2.5">
        <span className="text-2xl" aria-hidden="true">
          {meta.flag}
        </span>
        <span
          className="tabular truncate text-4xl font-bold tracking-tight text-white sm:text-5xl"
          aria-live="polite"
          aria-atomic="true"
        >
          {formatAmount(animated, 2)}
        </span>
        <span className="text-lg font-semibold text-white/50 sm:text-xl">{toCode}</span>
      </div>

      <p className="tabular mt-3 text-sm text-white/45">
        1 {fromCode} = {formatRate(rate)} {toCode}
      </p>
    </motion.div>
  );
}
