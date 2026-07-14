import type { Metadata } from 'next';
import Link from 'next/link';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { comparisons } from '@/lib/data';
import { Breadcrumb } from '@/components/Breadcrumb';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Compare Certifications',
  description: 'Head-to-head comparisons between finance certifications, such as CFA vs FRM and CPA vs ACCA.',
  path: '/compare',
});

export default function ComparePage() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Compare', path: '/compare' },
  ];

  return (
    <div className="mx-auto max-w-content px-6 py-12">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <Breadcrumb items={crumbs} />
      <h1 className="font-serif text-display-md text-ink">Compare certifications</h1>
      <p className="mt-4 max-w-prose text-steel">Direct, side-by-side comparisons to help you choose between two credentials.</p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {comparisons.map((cmp) => (
          <Link
            key={cmp.slug}
            href={`/compare/${cmp.slug}` as any}
            className="group block border border-line p-5 transition-colors hover:border-ink"
          >
            <h2 className="font-serif text-lg text-ink">{cmp.title}</h2>
            <p className="mt-2 text-sm text-steel">{cmp.summary}</p>
            <p className="mt-4 font-mono text-xs text-ink group-hover:underline">Read comparison →</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
