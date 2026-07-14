import type { Certification } from '@/lib/types';

export function StudyCommitmentComparison({ certs, notes }: { certs: [Certification, Certification]; notes: string }) {
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        {certs.map((cert) => (
          <div key={cert.slug} className="border border-line p-5">
            <p className="eyebrow">{cert.shortName}</p>
            <p className="mt-2 font-mono text-xl text-ink">
              {cert.estimatedStudyHours.min}–{cert.estimatedStudyHours.max} hrs
              {cert.estimatedStudyHours.perLevel ? ' / level' : ''}
            </p>
            <p className="mt-1 text-xs text-steel">
              Typical completion: {cert.typicalCompletionYears.min}–{cert.typicalCompletionYears.max} years
            </p>
          </div>
        ))}
      </div>
      <p className="mt-5 max-w-prose text-sm leading-relaxed text-steel">{notes}</p>
    </div>
  );
}
