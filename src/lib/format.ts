/** Formats a numeric amount with locale-aware thousands separators. */
export function formatAmount(value: number, maxFractionDigits = 2): string {
  if (!Number.isFinite(value)) return '0';
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxFractionDigits,
  }).format(value);
}

/** Formats an exchange rate, giving small rates extra precision. */
export function formatRate(rate: number): string {
  if (!Number.isFinite(rate)) return '0';
  const fractionDigits = rate >= 100 ? 2 : rate >= 1 ? 4 : 6;
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: fractionDigits,
  }).format(rate);
}

/** Converts the API's UTC timestamp string into a friendly relative + absolute label. */
export function formatUpdatedTimestamp(utc: string): { absolute: string; relative: string } {
  const date = new Date(utc);
  if (Number.isNaN(date.getTime())) {
    return { absolute: utc, relative: '' };
  }

  const absolute = new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'UTC',
  }).format(date);

  const diffMs = Date.now() - date.getTime();
  const diffMin = Math.round(diffMs / 60000);

  let relative: string;
  if (diffMin < 1) relative = 'just now';
  else if (diffMin < 60) relative = `${diffMin}m ago`;
  else if (diffMin < 1440) relative = `${Math.round(diffMin / 60)}h ago`;
  else relative = `${Math.round(diffMin / 1440)}d ago`;

  return { absolute: `${absolute} UTC`, relative };
}
