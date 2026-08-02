import { motion } from 'framer-motion';

export function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6 sm:px-8"
    >
      <div className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-flux-cyan/40 bg-flux-cyan/10 shadow-brutal-sm">
          <span className="text-sm font-bold text-flux-cyan">◈</span>
        </div>
        <span className="font-grotesk text-lg font-bold tracking-tight">
          FLUX<span className="text-flux-cyan">.</span>
        </span>
      </div>

      <nav className="hidden items-center gap-8 text-sm font-medium text-white/55 md:flex">
        <a href="#swap" className="transition-colors hover:text-white">
          Swap
        </a>
        <a href="#liquidity" className="transition-colors hover:text-white">
          Liquidity
        </a>
        <a href="#protocol" className="transition-colors hover:text-white">
          Protocol
        </a>
      </nav>

      <button
        type="button"
        className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-white transition-all hover:border-flux-cyan/50 hover:bg-flux-cyan/10 hover:text-flux-cyan active:scale-95"
      >
        Connect Wallet
      </button>
    </motion.header>
  );
}
