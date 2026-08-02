import { motion } from 'framer-motion';

interface SwapButtonProps {
  onSwap: () => void;
  flipCount: number;
}

/**
 * Circular swap control. `flipCount` increments on every click, driving a
 * full 180° rotation each time (Framer Motion tweens from the previous
 * angle, so repeated clicks keep spinning the same direction).
 */
export function SwapButton({ onSwap, flipCount }: SwapButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onSwap}
      aria-label="Swap From and To currencies"
      whileTap={{ scale: 0.85 }}
      className="group relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-void-800 text-flux-cyan shadow-brutal-sm transition-colors hover:border-flux-cyan/60 hover:bg-void-700 sm:h-12 sm:w-12"
    >
      <motion.svg
        animate={{ rotate: flipCount * 180 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M7 10L3 6L7 2"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M3 6H16C18.7614 6 21 8.23858 21 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path
          d="M17 14L21 18L17 22"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M21 18H8C5.23858 18 3 15.7614 3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </motion.svg>
    </motion.button>
  );
}
