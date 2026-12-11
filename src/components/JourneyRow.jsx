export function JourneyRow({ entry }) {
  return (
    <div className="grid grid-cols-1 gap-1 border-b border-border-default py-3.5 last:border-b-0 sm:grid-cols-[minmax(0,1.25fr)_minmax(0,1.15fr)_auto] sm:items-center sm:gap-4">
      <div className="flex items-center gap-2.5">
        <span className="hidden rounded bg-raised/70 px-1.5 py-0.5 font-mono text-[11px] text-accent-text sm:inline-block">
          {entry.commitTag}
        </span>
        <span className="text-sm font-medium text-ink">{entry.role}</span>
      </div>
      <div className="text-sm text-muted">{entry.place}</div>
      <div className="font-mono text-xs text-muted sm:text-right">
        {entry.when}
      </div>
    </div>
  );
}
