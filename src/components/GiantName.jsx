export function GiantName({ name }) {
  return (
    <div
      className="pointer-events-none select-none overflow-hidden text-center"
      aria-hidden="true"
    >
      <span className="giant-name block whitespace-nowrap text-[clamp(2.5rem,11.5vw,9.25rem)] font-extrabold italic uppercase leading-[0.9] tracking-[-0.03em]">
        {name}
      </span>
    </div>
  );
}
