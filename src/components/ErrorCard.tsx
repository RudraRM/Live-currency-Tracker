import { motion } from 'framer-motion';

interface ErrorCardProps {
  message: string;
  onRetry: () => void;
}

export function ErrorCard({ message, onRetry }: ErrorCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass w-full max-w-[26rem] p-8 text-center"
      role="alert"
    >
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-flux-magenta/40 bg-flux-magenta/10 text-xl">
        !
      </div>
      <h2 className="font-grotesk text-lg font-semibold text-white">Couldn't reach the rate oracle</h2>
      <p className="mt-2 text-sm text-white/45">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-6 rounded-full border border-flux-cyan/40 bg-flux-cyan/10 px-5 py-2.5 text-sm font-semibold text-flux-cyan transition-colors hover:bg-flux-cyan/20 active:scale-95"
      >
        Try again
      </button>
    </motion.div>
  );
}
