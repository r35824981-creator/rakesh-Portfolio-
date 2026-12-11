import { computedStats } from '../content/facts';
import { Card } from '../components/Card';

export function Facts() {
  return (
    <section
      aria-label="Facts computed from content"
      className="mx-auto max-w-6xl px-6 py-6 md:px-10 md:py-10"
    >
      <Card className="overflow-hidden">
        <div className="grid grid-cols-2 divide-y divide-border-default md:grid-cols-4 md:divide-x md:divide-y-0">
          {computedStats.map((stat, index) => (
            <div
              key={stat.id}
              className={`flex flex-col items-center justify-center px-6 py-8 text-center ${
                index % 2 === 1 ? 'border-l border-border-default md:border-l-0' : ''
              }`}
            >
              <span className="text-4xl font-semibold tracking-[-0.02em] text-ink sm:text-[44px]">
                {stat.value}
              </span>
              <span className="mt-2 text-sm font-medium text-muted">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}
