export function SectionHeader({ title, subtitle, id }) {
  return (
    <header className="mx-auto mb-10 max-w-2xl text-center md:mb-12">
      <h2
        id={id}
        className="text-[28px] font-semibold leading-tight tracking-[-0.02em] text-ink md:text-[40px]"
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="mx-auto mt-3 max-w-[560px] text-base leading-relaxed text-muted">
          {subtitle}
        </p>
      ) : null}
    </header>
  );
}
