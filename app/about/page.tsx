import type { Metadata } from 'next';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { Breadcrumb } from '@/components/Breadcrumb';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'About',
  description: 'FinBlue is an independent resource comparing global finance certifications to help you plan your career.',
  path: '/about',
});

export default function AboutPage() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
  ];

  return (
    <div className="mx-auto max-w-content px-6 py-12">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <Breadcrumb items={crumbs} />
      <h1 className="font-serif text-display-md text-ink">About FinBlue</h1>
      <div className="prose-content mt-6 max-w-prose space-y-4 leading-relaxed text-ink/90">
        <p>
          FinBlue helps people compare finance certifications — CFA, CPA, FRM, ACCA, FMVA, and others — on cost,
          difficulty, timeline, and recognition, so a decision that normally takes weeks of scattered research
          takes minutes.
        </p>
        <p>
          We are independent and not affiliated with any certification body. Every certification page links to
          primary sources, and every page marked with a placeholder notice is pending verification before we
          treat it as fact — see our{' '}
          <a href="/editorial-policy" className="text-signal hover:underline">
            Editorial Policy
          </a>{' '}
          for how we handle sourcing and updates.
        </p>
        <p>FinBlue is supported by advertising and, where disclosed, affiliate partnerships.</p>
      </div>
    </div>
  );
}
