import { motion } from 'framer-motion';

interface Benefit {
  icon: string;
  title: string;
  description: string;
  stat: string;
  statLabel: string;
}

const BENEFITS: Benefit[] = [
  {
    icon: '⟠',
    title: 'Deep liquidity pools',
    description:
      'Rates are aggregated across a distributed network of sources, so large conversions settle at the same mid-market price as small ones.',
    stat: '150+',
    statLabel: 'currency pairs',
  },
  {
    icon: '⚡',
    title: 'Instant settlement',
    description:
      'Every conversion is computed client-side against the live rate snapshot — no round trip, no waiting on order books.',
    stat: '<10ms',
    statLabel: 'quote latency',
  },
  {
    icon: '🛡',
    title: 'Zero custody risk',
    description:
      'FLUX never holds funds. Rates are read-only market data — your assets stay in your own wallet or account at all times.',
    stat: '0',
    statLabel: 'funds held',
  },
  {
    icon: '◈',
    title: 'Transparent spreads',
    description:
      'What you see is the raw mid-market rate pulled straight from the oracle feed — no markup baked into the displayed quote.',
    stat: '0%',
    statLabel: 'hidden markup',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function LiquidityBenefits() {
  return (
    <section id="liquidity" className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
        className="mx-auto mb-14 max-w-2xl text-center"
      >
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-flux-cyan">
          Liquidity Provider Benefits
        </span>
        <h2 className="mt-3 text-balance font-grotesk text-3xl font-bold tracking-tight sm:text-4xl">
          Built on protocol-grade liquidity
        </h2>
        <p className="mt-4 text-balance text-white/50">
          FLUX routes every quote through aggregated liquidity — the same
          infrastructure principles that power decentralized exchanges,
          applied to global fiat rates.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {BENEFITS.map((benefit) => (
          <motion.div
            key={benefit.title}
            variants={cardVariants}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="glass group relative flex flex-col overflow-hidden p-5 sm:p-6"
          >
            <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-flux-cyan/0 blur-2xl transition-colors duration-500 group-hover:bg-flux-cyan/15" />

            <span className="text-2xl">{benefit.icon}</span>
            <h3 className="mt-4 font-grotesk text-base font-semibold text-white">{benefit.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-white/45">{benefit.description}</p>

            <div className="mt-5 border-t border-white/10 pt-4">
              <span className="tabular font-grotesk text-2xl font-bold text-flux-cyan">{benefit.stat}</span>
              <span className="ml-1.5 text-xs text-white/40">{benefit.statLabel}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
