export function StatusBadge({ status, label }) {
  const tone =
    status === 'shipped'
      ? 'text-success border-success/30 bg-success/10'
      : status === 'in-progress'
        ? 'text-accent-text border-accent-text/30 bg-accent-text/10'
        : 'text-muted border-border-default bg-surface/70';

  const dot =
    status === 'shipped'
      ? 'bg-success'
      : status === 'in-progress'
        ? 'bg-accent-text'
        : 'bg-muted';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${tone}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} aria-hidden="true" />
      {label}
    </span>
  );
}
