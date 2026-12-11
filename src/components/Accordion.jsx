import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Card } from './Card';

export function AccordionItem({ item, isOpen, onToggle }) {
  const panelId = `faq-panel-${item.id}`;
  const buttonId = `faq-button-${item.id}`;

  return (
    <Card
      featured={isOpen}
      className="transition-colors duration-200"
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
        >
          <span className="text-base font-medium text-ink sm:text-lg">
            {item.question}
          </span>
          <span
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border-strong bg-raised/80 text-ink transition-colors"
            aria-hidden="true"
          >
            {isOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!isOpen}
        className="px-5 pb-5 sm:px-6 sm:pb-6"
      >
        <p className="max-w-[68ch] text-sm leading-relaxed text-muted sm:text-base">
          {item.answer}
        </p>
      </div>
    </Card>
  );
}

export function Accordion({ items }) {
  const [openId, setOpenId] = useState(items[0]?.id ?? null);

  return (
    <div className="mx-auto flex max-w-[880px] flex-col gap-3.5">
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          item={item}
          isOpen={openId === item.id}
          onToggle={() =>
            setOpenId((prev) => (prev === item.id ? null : item.id))
          }
        />
      ))}
    </div>
  );
}
