import { AnimatePresence } from 'framer-motion';
import { useCurrencyData } from '@/hooks/useCurrencyData';
import { AmbientBackground } from '@/components/AmbientBackground';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { SwapCard } from '@/components/SwapCard';
import { SkeletonCard } from '@/components/SkeletonCard';
import { ErrorCard } from '@/components/ErrorCard';
import { RateTicker } from '@/components/RateTicker';
import { LiquidityBenefits } from '@/components/LiquidityBenefits';
import { Footer } from '@/components/Footer';

export default function App() {
  const { snapshot, status, error, refresh } = useCurrencyData();

  return (
    <div className="relative min-h-screen">
      <AmbientBackground />
      <Navbar />
      <Hero />

      <main id="swap" className="flex justify-center px-5 pb-6">
        <AnimatePresence mode="wait">
          {!snapshot && (status === 'loading' || status === 'idle') ? (
            <SkeletonCard key="skeleton" />
          ) : !snapshot && status === 'error' ? (
            <ErrorCard key="error" message={error ?? 'Unknown error'} onRetry={refresh} />
          ) : snapshot ? (
            <SwapCard key="card" snapshot={snapshot} onRefresh={refresh} isRefreshing={status === 'loading'} />
          ) : null}
        </AnimatePresence>
      </main>

      {snapshot && (
        <div className="mt-14">
          <RateTicker snapshot={snapshot} />
        </div>
      )}

      <LiquidityBenefits />
      <Footer />
    </div>
  );
}
