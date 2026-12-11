import { site } from '../content/site';
import { buildCards } from '../content/build';
import { SectionHeader } from '../components/SectionHeader';
import { Card } from '../components/Card';

function BuildIllustration({ kind }) {
  if (kind === 'web') {
    return (
      <svg
        viewBox="0 0 260 130"
        fill="none"
        className="h-28 w-full text-accent-text/45"
        aria-hidden="true"
      >
        <rect
          x="18"
          y="14"
          width="224"
          height="102"
          rx="12"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <line
          x1="18"
          y1="36"
          x2="242"
          y2="36"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle cx="34" cy="25" r="3" fill="currentColor" />
        <circle cx="46" cy="25" r="3" fill="currentColor" />
        <circle cx="58" cy="25" r="3" fill="currentColor" />
        <path
          d="M110 64l-16 14 16 14M150 64l16 14-16 14M135 58l-10 40"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (kind === 'frontend') {
    return (
      <svg
        viewBox="0 0 260 130"
        fill="none"
        className="h-28 w-full text-accent-text/45"
        aria-hidden="true"
      >
        <rect
          x="26"
          y="22"
          width="140"
          height="88"
          rx="10"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <rect
          x="148"
          y="14"
          width="86"
          height="96"
          rx="12"
          stroke="currentColor"
          strokeWidth="1.4"
          fill="var(--bg-surface)"
          fillOpacity="0.65"
        />
        <line
          x1="44"
          y1="44"
          x2="124"
          y2="44"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <rect
          x="44"
          y="58"
          width="82"
          height="32"
          rx="6"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <rect
          x="164"
          y="32"
          width="54"
          height="24"
          rx="6"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <line
          x1="164"
          y1="72"
          x2="218"
          y2="72"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <line
          x1="164"
          y1="86"
          x2="202"
          y2="86"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 260 130"
      fill="none"
      className="h-28 w-full text-accent-text/45"
      aria-hidden="true"
    >
      <rect
        x="24"
        y="16"
        width="212"
        height="98"
        rx="12"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <line
        x1="46"
        y1="92"
        x2="214"
        y2="92"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <rect x="60" y="66" width="16" height="26" rx="3" stroke="currentColor" strokeWidth="1.3" />
      <rect x="94" y="48" width="16" height="44" rx="3" stroke="currentColor" strokeWidth="1.3" />
      <rect x="128" y="56" width="16" height="36" rx="3" stroke="currentColor" strokeWidth="1.3" />
      <rect x="162" y="34" width="16" height="58" rx="3" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M56 58L102 40L136 48L170 28L204 38"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Build() {
  const { id, heading, subtitle } = site.sections.build;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24"
    >
      <SectionHeader id={`${id}-heading`} title={heading} subtitle={subtitle} />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {buildCards.map((card) => (
          <Card
            key={card.id}
            as="article"
            interactive
            className="flex flex-col justify-between p-6"
          >
            <div className="rounded-2xl border border-border-default bg-canvas/55 p-4">
              <BuildIllustration kind={card.illustration} />
            </div>
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-ink sm:text-xl">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {card.description}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
