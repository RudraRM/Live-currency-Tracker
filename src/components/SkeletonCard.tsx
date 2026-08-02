import { motion } from 'framer-motion';

function Shimmer({ className = '' }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-xl bg-white/[0.06] ${className}`}>
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  );
}

/** Framer-Motion loading skeleton shown while the initial rate fetch is in flight. */
export function SkeletonCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="glass w-full max-w-[26rem] p-6 sm:p-8"
      aria-live="polite"
      aria-busy="true"
    >
      <Shimmer className="h-4 w-40" />
      <Shimmer className="mt-6 h-16 w-full" />
      <div className="mt-4 flex items-center gap-3">
        <Shimmer className="h-14 flex-1" />
        <Shimmer className="h-10 w-10 rounded-full" />
        <Shimmer className="h-14 flex-1" />
      </div>
      <Shimmer className="mt-6 h-24 w-full" />
      <Shimmer className="mt-4 h-3 w-32" />
      <span className="sr-only">Loading live exchange rates…</span>
    </motion.div>
  );
}
