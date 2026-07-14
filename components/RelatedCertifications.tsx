import type { Certification } from '@/lib/types';
import { CertificationCard } from '@/components/CertificationCard';

export function RelatedCertifications({ certs }: { certs: Certification[] }) {
  if (certs.length === 0) return null;
  return (
    <section aria-labelledby="related-heading">
      <h2 id="related-heading" className="font-serif text-display-sm text-ink">
        Related certifications
      </h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {certs.map((c) => (
          <CertificationCard key={c.slug} cert={c} />
        ))}
      </div>
    </section>
  );
}
