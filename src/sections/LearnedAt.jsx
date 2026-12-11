import { site } from '../content/site';
import { learnedAtPlaces } from '../content/learnedAt';

export function LearnedAt() {
  return (
    <section
      aria-label={site.sections.learnedAt.label}
      className="mx-auto max-w-6xl px-6 py-8 md:px-10 md:py-12"
    >
      <p className="text-center text-xs font-medium uppercase tracking-[0.14em] text-muted">
        {site.sections.learnedAt.label}
      </p>
      <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 sm:gap-x-14">
        {learnedAtPlaces.map((place) => (
          <li
            key={place}
            className="text-lg font-semibold tracking-[-0.01em] text-muted/85 transition-colors hover:text-ink sm:text-xl"
          >
            {place}
          </li>
        ))}
      </ul>
    </section>
  );
}
