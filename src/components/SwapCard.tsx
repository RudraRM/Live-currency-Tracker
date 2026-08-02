import { motion } from 'framer-motion';
import { AmountInput } from '@/components/AmountInput';
import { CurrencySelect } from '@/components/CurrencySelect';
import { SwapButton } from '@/components/SwapButton';
import { ConvertedOutput } from '@/components/ConvertedOutput';
import { LastUpdated } from '@/components/LastUpdated';
import { useCurrencyConverter } from '@/hooks/useCurrencyConverter';
import type { RateSnapshot } from '@/types/currency';

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

interface SwapCardProps {
  snapshot: RateSnapshot;
  onRefresh: () => void;
  isRefreshing: boolean;
}

export function SwapCard({ snapshot, onRefresh, isRefreshing }: SwapCardProps) {
  const {
    fromCode,
    toCode,
    setFromCode,
    setToCode,
    swap,
    flipCount,
    amountInput,
    setAmountInput,
    convertedAmount,
    pairRate,
  } = useCurrencyConverter(snapshot);

  return (
    <motion.div
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
      }}
      initial="hidden"
      animate="visible"
      className="glass relative w-full max-w-[26rem] p-6 sm:p-8"
    >
      <motion.div variants={itemVariants} className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-flux-lime shadow-[0_0_10px_2px_rgba(200,255,77,0.6)]" />
          <h2 className="font-grotesk text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
            Instant Swap
          </h2>
        </div>
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-white/40">
          On-chain rates
        </span>
      </motion.div>

      <motion.div variants={itemVariants}>
        <AmountInput value={amountInput} onChange={setAmountInput} currencyCode={fromCode} />
      </motion.div>

      <motion.div variants={itemVariants} className="relative my-3 flex items-center gap-1.5 sm:gap-2.5">
        <CurrencySelect label="From" codes={snapshot.codes} value={fromCode} onChange={setFromCode} disabledCode={toCode} />
        <div className="flex items-end pb-3">
          <SwapButton onSwap={swap} flipCount={flipCount} />
        </div>
        <CurrencySelect label="To" codes={snapshot.codes} value={toCode} onChange={setToCode} disabledCode={fromCode} />
      </motion.div>

      <motion.div variants={itemVariants} className="mt-4">
        <ConvertedOutput amount={convertedAmount} toCode={toCode} fromCode={fromCode} rate={pairRate} />
      </motion.div>

      <motion.div variants={itemVariants}>
        <LastUpdated utc={snapshot.lastUpdatedUtc} onRefresh={onRefresh} isRefreshing={isRefreshing} />
      </motion.div>
    </motion.div>
  );
}
