import { formatUpdatedTimestamp } from '@/lib/format';

interface LastUpdatedProps {
  utc: string;
  onRefresh: () => void;
  isRefreshing: boolean;
}

export function LastUpdated({ utc, onRefresh, isRefreshing }: LastUpdatedProps) {
  const { absolute, relative } = formatUpdatedTimestamp(utc);

  return (
    <div className="mt-5 flex items-center justify-between gap-3 text-xs text-white/40">
      <div className="flex items-center gap-1.5">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-flux-lime opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-flux-lime" />
        </span>
        <span>
          Rates synced <span className="text-white/60">{absolute}</span>
          {relative && <span className="text-white/35"> · {relative}</span>}
        </span>
      </div>
      <button
        type="button"
        onClick={onRefresh}
        disabled={isRefreshing}
        className="rounded-full border border-white/10 px-2.5 py-1 font-medium text-white/50 transition-colors hover:border-flux-cyan/40 hover:text-flux-cyan disabled:opacity-40"
      >
        {isRefreshing ? 'Syncing…' : 'Refresh'}
      </button>
    </div>
  );
}
