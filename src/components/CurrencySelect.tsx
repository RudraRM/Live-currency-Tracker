import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { getCurrencyMeta } from '@/data/currencyMeta';

interface CurrencySelectProps {
  label: string;
  codes: readonly string[];
  value: string;
  onChange: (code: string) => void;
  /** The code selected in the paired dropdown, disabled here to avoid A→A. */
  disabledCode?: string;
}

/**
 * Accessible, searchable currency combobox. Implements the WAI-ARIA combobox
 * pattern (listbox popup) with full keyboard navigation: ArrowUp/Down to
 * move, Enter to select, Escape to close, type-to-filter.
 */
export function CurrencySelect({ label, codes, value, onChange, disabledCode }: CurrencySelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const baseId = useId();
  const listboxId = `${baseId}-listbox`;

  const selectedMeta = getCurrencyMeta(value);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pool = codes.filter((code) => code !== disabledCode);
    if (!q) return pool;
    return pool.filter((code) => {
      const meta = getCurrencyMeta(code);
      return code.toLowerCase().includes(q) || meta.name.toLowerCase().includes(q);
    });
  }, [codes, disabledCode, query]);

  useEffect(() => {
    if (!open) return;
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(Math.max(0, filtered.indexOf(value)));
      requestAnimationFrame(() => inputRef.current?.focus());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const activeEl = listRef.current?.children[activeIndex] as HTMLElement | undefined;
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, open]);

  function commitSelection(code: string) {
    onChange(code);
    setOpen(false);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
        break;
      case 'Enter': {
        event.preventDefault();
        const target = filtered[activeIndex];
        if (target) commitSelection(target);
        break;
      }
      case 'Escape':
        event.preventDefault();
        setOpen(false);
        break;
      case 'Tab':
        setOpen(false);
        break;
    }
  }

  return (
    <div ref={containerRef} className="relative flex-1 min-w-0">
      <span className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.18em] text-white/40">
        {label}
      </span>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={`${label}: ${selectedMeta.name} (${selectedMeta.code})`}
        className="glass-inset flex w-full items-center gap-1.5 px-2 py-2.5 text-left transition-colors hover:bg-white/[0.06] active:scale-[0.98] motion-safe:transition-transform sm:gap-2.5 sm:px-3.5 sm:py-3"
      >
        <span className="shrink-0 text-lg leading-none sm:text-2xl" aria-hidden="true">
          {selectedMeta.flag}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block whitespace-nowrap text-sm font-semibold tracking-wide sm:text-base">
            {selectedMeta.code}
          </span>
          <span className="hidden truncate text-xs text-white/45 sm:block">{selectedMeta.name}</span>
        </span>
        <motion.svg
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className="shrink-0 text-white/40"
        >
          <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scaleY: 0.92 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -8, scaleY: 0.92 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'top' }}
            className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-white/10 bg-void-800/95 shadow-glass backdrop-blur-2xl"
          >
            <div className="border-b border-white/10 p-2">
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded={open}
                aria-controls={listboxId}
                aria-autocomplete="list"
                aria-activedescendant={filtered[activeIndex] ? `${baseId}-opt-${filtered[activeIndex]}` : undefined}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search currency…"
                className="w-full rounded-xl bg-white/[0.06] px-3 py-2 text-sm text-white placeholder:text-white/35 focus:bg-white/[0.09]"
              />
            </div>
            <ul
              ref={listRef}
              id={listboxId}
              role="listbox"
              aria-label={`${label} options`}
              className="scroll-slim max-h-64 overflow-y-auto p-1.5"
            >
              {filtered.length === 0 && (
                <li className="px-3 py-6 text-center text-sm text-white/40">No matches found</li>
              )}
              {filtered.map((code, index) => {
                const meta = getCurrencyMeta(code);
                const isSelected = code === value;
                const isActive = index === activeIndex;
                return (
                  <li
                    key={code}
                    id={`${baseId}-opt-${code}`}
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => commitSelection(code)}
                    className={`flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors ${
                      isActive ? 'bg-flux-cyan/15 text-flux-cyan' : 'text-white/85 hover:bg-white/[0.06]'
                    }`}
                  >
                    <span className="text-lg leading-none" aria-hidden="true">
                      {meta.flag}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium">{meta.code}</span>
                      <span className="block truncate text-xs text-white/40">{meta.name}</span>
                    </span>
                    {isSelected && (
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
