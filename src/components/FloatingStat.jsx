export function FloatingStat({ value, label, className = '' }) {
  return (
    <div
      className={`glass rounded-2xl px-3.5 py-2.5 text-left sm:px-5 sm:py-3.5 ${className}`.trim()}
    >
      <div className="text-xl font-semibold leading-none tracking-[-0.02em] text-ink sm:text-3xl">
        {value}
      </div>
      <div className="mt-1 text-xs font-medium text-muted sm:text-[13px]">
        {label}
      </div>
    </div>
  );
}
