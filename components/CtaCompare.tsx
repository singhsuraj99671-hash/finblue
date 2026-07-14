import Link from 'next/link';

export function CtaCompare({ shortName }: { shortName: string }) {
  return (
    <div className="border border-ink p-6 sm:p-8">
      <p className="eyebrow">Next step</p>
      <h2 className="mt-2 font-serif text-display-sm text-ink">Not sure {shortName} is the right fit?</h2>
      <p className="mt-3 max-w-prose text-sm leading-relaxed text-steel">
        The best way to decide is to see it next to the alternative you&apos;re weighing it against — cost, timeline,
        and recognition side by side, not just in isolation.
      </p>
      <div className="mt-6 flex flex-wrap gap-4">
        <Link href="/compare" className="border border-ink bg-ink px-5 py-2.5 text-sm text-paper transition-opacity hover:opacity-85">
          Compare certifications
        </Link>
        <Link href="/certifications" className="border border-line px-5 py-2.5 text-sm text-ink transition-colors hover:border-ink">
          Browse all certifications
        </Link>
      </div>
    </div>
  );
}
