import type { Faq } from '@/lib/types';

export function FaqAccordion({ items }: { items: Faq[] }) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="font-serif text-display-sm text-ink">
        Frequently asked questions
      </h2>
      <div className="mt-5 divide-y divide-line border-t border-line">
        {items.map((faq) => (
          <details key={faq.id} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-sans text-[0.95rem] text-ink">
              {faq.question}
              <span className="shrink-0 font-mono text-steel transition-transform group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="mt-3 max-w-prose text-sm leading-relaxed text-steel">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
