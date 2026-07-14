import type { Certification } from '@/lib/types';
import { getProviderById } from '@/lib/data';
import { DifficultyBadge } from '@/components/DifficultyBadge';

export function CertHero({ cert, readingTime }: { cert: Certification; readingTime: number }) {
  const provider = getProviderById(cert.providerId);

  return (
    <header>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-steel">
        <span className="eyebrow">{provider?.name ?? 'Certification'}</span>
        <span aria-hidden="true">·</span>
        <span>{readingTime} min read</span>
        <span aria-hidden="true">·</span>
        <span>Updated {cert.lastUpdated}</span>
      </div>

      <h1 className="mt-3 font-serif text-display-md text-ink sm:text-display-lg">{cert.name}</h1>
      <p className="mt-4 max-w-prose text-lg leading-relaxed text-steel">{cert.summary}</p>

      {/* Vital-stats strip: the five facts a reader needs before they read a word of body copy. */}
      <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-line py-6 sm:grid-cols-4">
        <div>
          <dt className="eyebrow">Difficulty</dt>
          <dd className="mt-1.5">
            <DifficultyBadge level={cert.difficulty} />
          </dd>
        </div>
        <div>
          <dt className="eyebrow">Career level</dt>
          <dd className="mt-1.5 font-mono text-sm text-ink">{cert.careerLevel}</dd>
        </div>
        <div>
          <dt className="eyebrow">Study time</dt>
          <dd className="mt-1.5 font-mono text-sm text-ink">
            {cert.estimatedStudyHours.min}–{cert.estimatedStudyHours.max} hrs
            {cert.estimatedStudyHours.perLevel ? ' / level' : ''}
          </dd>
        </div>
        <div>
          <dt className="eyebrow">Exam levels</dt>
          <dd className="mt-1.5 font-mono text-sm text-ink">{cert.examStructure.levels.length}</dd>
        </div>
      </dl>

      {provider && (
        <a
          href={provider.website}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="mt-6 inline-flex items-center gap-2 border border-ink bg-ink px-5 py-2.5 text-sm text-paper transition-opacity hover:opacity-85"
        >
          Visit official {provider.name} site
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      )}
    </header>
  );
}
