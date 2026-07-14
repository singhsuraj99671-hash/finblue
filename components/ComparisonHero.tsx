import type { Certification, Comparison } from '@/lib/types';
import { DifficultyBadge } from '@/components/DifficultyBadge';

export function ComparisonHero({
  cmp,
  certs,
  readingTime,
}: {
  cmp: Comparison;
  certs: [Certification, Certification];
  readingTime: number;
}) {
  return (
    <header>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-steel">
        <span className="eyebrow">Comparison</span>
        <span aria-hidden="true">·</span>
        <span>{readingTime} min read</span>
        <span aria-hidden="true">·</span>
        <span>Updated {cmp.lastUpdated}</span>
      </div>

      <h1 className="mt-3 font-serif text-display-md text-ink sm:text-display-lg">{cmp.title}</h1>
      <p className="mt-4 max-w-prose text-lg leading-relaxed text-steel">{cmp.summary}</p>

      <div className="mt-8 flex flex-wrap items-center gap-6 border-y border-line py-6">
        {certs.map((cert) => (
          <div key={cert.slug} className="flex items-center gap-3">
            <span className="font-serif text-lg text-ink">{cert.shortName}</span>
            <DifficultyBadge level={cert.difficulty} />
          </div>
        ))}
      </div>

      <div className="mt-6 max-w-prose border border-signal/30 bg-signalTint/40 p-5">
        <p className="eyebrow mb-2 text-signal">Quick recommendation</p>
        <p className="text-sm leading-relaxed text-ink/90">{cmp.recommendationNotes}</p>
      </div>
    </header>
  );
}
