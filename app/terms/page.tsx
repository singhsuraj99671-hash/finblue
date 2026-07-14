import type { Metadata } from 'next';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { Breadcrumb } from '@/components/Breadcrumb';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Terms of Use',
  description: 'The terms governing use of the FinBlue website.',
  path: '/terms',
});

export default function TermsPage() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Terms', path: '/terms' },
  ];

  return (
    <div className="mx-auto max-w-content px-6 py-12">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <Breadcrumb items={crumbs} />
      <h1 className="font-serif text-display-md text-ink">Terms of Use</h1>
      <div className="mt-6 max-w-prose space-y-6 leading-relaxed text-ink/90">
        <section>
          <h2 className="font-serif text-lg text-ink">Use of content</h2>
          <p className="mt-2 text-sm text-steel">
            [Placeholder — to be finalized with legal review.] Content on FinBlue is provided for informational
            purposes and may be reproduced only with attribution and a link back to the source page.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-lg text-ink">No professional advice</h2>
          <p className="mt-2 text-sm text-steel">
            Nothing on FinBlue constitutes financial, career, or legal advice. See our Disclaimer for detail.
          </p>
        </section>
        <p className="text-xs text-steel">Last updated: [placeholder date].</p>
      </div>
    </div>
  );
}
