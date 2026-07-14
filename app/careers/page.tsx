import type { Metadata } from 'next';
import Link from 'next/link';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { careers } from '@/lib/data';
import { Breadcrumb } from '@/components/Breadcrumb';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Finance Career Paths',
  description: 'Career profiles linked to finance certifications: roles, typical employers, and which credential fits each path.',
  path: '/careers',
});

export default function CareersPage() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Careers', path: '/careers' },
  ];

  return (
    <div className="mx-auto max-w-content px-6 py-12">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <Breadcrumb items={crumbs} />
      <h1 className="font-serif text-display-md text-ink">Finance career paths</h1>
      <p className="mt-4 max-w-prose text-steel">Career profiles referenced from certification pages, grouped by the roles each credential supports.</p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {careers.map((career) => (
          <Link
            key={career.slug}
            href={`/careers/${career.slug}` as any}
            className="group block border border-line p-5 transition-colors hover:border-ink"
          >
            <h2 className="font-serif text-lg text-ink">{career.title}</h2>
            <p className="mt-2 text-sm text-steel">{career.description}</p>
            <p className="mt-4 font-mono text-xs text-ink group-hover:underline">View related certifications →</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
