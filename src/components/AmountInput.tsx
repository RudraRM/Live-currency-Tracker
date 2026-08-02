import { useId } from 'react';

interface AmountInputProps {
  value: string;
  onChange: (raw: string) => void;
  currencyCode: string;
}

/** Validates keystrokes so only a positive, single-decimal numeric string can ever land in state. */
function sanitize(raw: string): string | null {
  if (raw === '') return '';
  // Allow digits and a single decimal point; strip anything else (letters, minus signs, extra dots).
  const cleaned = raw.replace(/[^0-9.]/g, '');
  const parts = cleaned.split('.');
  const normalized = parts.length > 2 ? `${parts[0]}.${parts.slice(1).join('')}` : cleaned;
  if (normalized === '.') return '0.';
  return normalized;
}

export function AmountInput({ value, onChange, currencyCode }: AmountInputProps) {
  const id = useId();

  return (
    <div className="glass-inset px-4 py-3.5 sm:px-5 sm:py-4">
      <label htmlFor={id} className="mb-1 block text-[11px] font-medium uppercase tracking-[0.18em] text-white/40">
        Amount
      </label>
      <div className="flex items-center gap-3">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          spellCheck={false}
          aria-label={`Amount in ${currencyCode}`}
          value={value}
          placeholder="0.00"
          onChange={(e) => {
            const next = sanitize(e.target.value);
            if (next !== null) onChange(next);
          }}
          className="tabular w-full min-w-0 bg-transparent text-3xl font-semibold tracking-tight text-white placeholder:text-white/25 sm:text-4xl"
        />
        <span className="shrink-0 text-lg font-medium text-white/40 sm:text-xl">{currencyCode}</span>
      </div>
    </div>
  );
}
