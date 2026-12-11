import { site } from '../content/site';
import { processContent } from '../content/process';
import { SectionHeader } from '../components/SectionHeader';
import { StepCard } from '../components/StepCard';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

export function Process() {
  const { id, heading, subtitle } = site.sections.process;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24"
    >
      <SectionHeader id={`${id}-heading`} title={heading} subtitle={subtitle} />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {processContent.steps.map((step) => (
          <StepCard
            key={step.number}
            number={step.number}
            title={step.title}
            description={step.description}
          />
        ))}
      </div>

      <Card className="mt-6 flex flex-col items-start justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center sm:px-8">
        <p className="text-base font-medium text-ink">
          {processContent.bar.text}
        </p>
        <Button variant="primary" href={processContent.bar.buttonHref} className="shrink-0">
          {processContent.bar.buttonLabel}
        </Button>
      </Card>
    </section>
  );
}
