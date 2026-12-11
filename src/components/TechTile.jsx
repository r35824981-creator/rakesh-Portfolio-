export function TechTile({ label, variant = 'default' }) {
  const styles =
    variant === 'learning'
      ? 'border-border-strong bg-raised/60 text-accent-secondary'
      : 'border-border-default bg-surface/90 text-ink';

  return (
    <span
      className={`inline-flex items-center rounded-xl border px-3 py-1.5 font-mono text-xs font-medium ${styles}`}
    >
      {label}
    </span>
  );
}
