import { motion } from 'framer-motion';

export function Hero() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-10 pt-6 text-center sm:pb-14 sm:pt-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-white/55"
      >
        <span className="flex h-1.5 w-1.5 rounded-full bg-flux-lime" />
        Decentralized rate aggregation · zero custody
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
        className="text-balance font-grotesk text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl"
      >
        Global currency
        <br />
        <span className="bg-gradient-to-r from-flux-cyan via-flux-violet to-flux-magenta bg-clip-text text-transparent">
          liquidity, unified.
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.2, ease: 'easeOut' }}
        className="mx-auto mt-5 max-w-xl text-balance text-base text-white/50 sm:text-lg"
      >
        Swap across 150+ fiat currencies at live mid-market rates. No spreads
        hidden in the quote, no accounts, no custody — just the protocol.
      </motion.p>
    </div>
  );
}
