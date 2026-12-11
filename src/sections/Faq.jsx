import { site } from '../content/site';
import { faqItems } from '../content/faq';
import { SectionHeader } from '../components/SectionHeader';
import { Accordion } from '../components/Accordion';

export function Faq() {
  const { id, heading, subtitle } = site.sections.faq;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24"
    >
      <SectionHeader id={`${id}-heading`} title={heading} subtitle={subtitle} />
      <Accordion items={faqItems} />
    </section>
  );
}
