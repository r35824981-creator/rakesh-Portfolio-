export function Todo({ what }) {
  if (!import.meta.env.DEV) {
    return null;
  }

  return (
    <div
      role="note"
      className="mt-3 rounded-xl border border-dashed border-border-strong bg-raised/40 px-3.5 py-2 font-mono text-xs text-accent-text"
    >
      TODO(Rakesh): {what}
    </div>
  );
}
