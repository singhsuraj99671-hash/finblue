import type { Metadata } from 'next';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { certifications } from '@/lib/data';
import { CertificationCard } from '@/components/CertificationCard';
import { Breadcrumb } from '@/components/Breadcrumb';
import { JsonLd } from '@/components/JsonLd';
import { AdPlaceholder } from '@/components/AdPlaceholder';

export const metadata: Metadata = buildMetadata({
  title: 'Certifications',
  description: 'Browse every finance certification tracked by FinBlue, including CFA, CPA, FRM, ACCA, and FMVA.',
  path: '/certifications',
});

export default function CertificationsPage() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Certifications', path: '/certifications' },
  ];

  return (
    <div className="mx-auto max-w-content px-6 py-12">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <Breadcrumb items={crumbs} />
      <h1 className="font-serif text-display-md text-ink">Certifications</h1>
      <p className="mt-4 max-w-prose text-steel">
        {certifications.length} finance certifications, compared on cost, difficulty, timeline, and where they&apos;re recognized.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert) => (
          <CertificationCard key={cert.slug} cert={cert} />
        ))}
      </div>

      <div className="mt-12">
        <AdPlaceholder slot="in-article" />
      </div>
    </div>
  );
}
