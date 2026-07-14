import Link from 'next/link';
import type { Certification } from '@/lib/types';
import { getProviderById } from '@/lib/data';
import { DifficultyBadge } from '@/components/DifficultyBadge';

export function CertificationCard({ cert }: { cert: Certification }) {
  const provider = getProviderById(cert.providerId);

  return (
    <Link
      href={`/certifications/${cert.slug}` as any}
      className="group block border border-line p-5 transition-colors hover:border-ink"
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <p className="eyebrow">{cert.shortName}</p>
          <h3 className="mt-1 font-serif text-lg leading-snug text-ink">{cert.name}</h3>
        </div>
        <DifficultyBadge level={cert.difficulty} />
      </div>
      <p className="text-sm leading-relaxed text-steel">{cert.summary}</p>
      <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs text-steel">
        <span>{provider?.name ?? 'Issuing body'}</span>
        <span className="font-mono text-ink group-hover:underline">View details →</span>
      </div>
    </Link>
  );
}
