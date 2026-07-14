import type { Certification } from '@/lib/types';
import { DifficultyBadge } from '@/components/DifficultyBadge';

export function DifficultyComparison({ certs, notes }: { certs: [Certification, Certification]; notes: string }) {
  return (
    <div>
      <div className="flex flex-wrap gap-8">
        {certs.map((cert) => (
          <div key={cert.slug} className="flex items-center gap-3">
            <span className="font-serif text-base text-ink">{cert.shortName}</span>
            <DifficultyBadge level={cert.difficulty} />
          </div>
        ))}
      </div>
      <p className="mt-5 max-w-prose text-sm leading-relaxed text-steel">{notes}</p>
    </div>
  );
}
