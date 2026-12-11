export function Chip({ variant = 'default', className = '', children }) {
  const styles =
    variant === 'learning'
      ? 'border-border-strong bg-raised/70 text-accent-secondary font-mono text-xs'
      : variant === 'accent'
        ? 'border-border-strong bg-raised/80 text-accent-text text-xs font-medium'
        : 'border-border-default bg-surface/80 text-muted text-xs font-medium';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 ${styles} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
