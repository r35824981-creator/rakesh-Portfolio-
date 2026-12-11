import { Card } from './Card';

export function StepCard({ number, title, description }) {
  return (
    <Card
      as="article"
      interactive
      className="relative flex flex-col justify-between overflow-hidden px-6 pb-6 pt-3 sm:px-7 sm:pb-7"
    >
      <div
        className="step-numeral -ml-3 select-none text-[88px] font-extrabold leading-[0.9] tracking-[-0.04em] sm:text-[104px]"
        aria-hidden="true"
      >
        {number}
      </div>
      <div className="mt-4">
        <h3 className="text-lg font-semibold text-ink sm:text-xl">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
      </div>
    </Card>
  );
}
