import type { Metadata } from 'next';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { Breadcrumb } from '@/components/Breadcrumb';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Editorial Policy',
  description: 'How FinBlue sources, verifies, and updates certification data.',
  path: '/editorial-policy',
});

export default function EditorialPolicyPage() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Editorial Policy', path: '/editorial-policy' },
  ];

  return (
    <div className="mx-auto max-w-content px-6 py-12">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <Breadcrumb items={crumbs} />
      <h1 className="font-serif text-display-md text-ink">Editorial Policy</h1>
      <div className="mt-6 max-w-prose space-y-6 leading-relaxed text-ink/90">
        <section>
          <h2 className="font-serif text-lg text-ink">Sourcing</h2>
          <p className="mt-2 text-sm text-steel">
            Every certification page links to the issuing body&apos;s own site in a Sources section. Where a figure
            (cost, study hours, pass rate, salary) has not yet been verified against a primary source, the page
            marks it as a placeholder rather than presenting an estimate as fact.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-lg text-ink">Independence</h2>
          <p className="mt-2 text-sm text-steel">
            FinBlue is not paid by any certification body to rank or recommend its credential. Where affiliate
            relationships exist, they are disclosed and do not influence comparative rankings or difficulty
            ratings.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-lg text-ink">Updates</h2>
          <p className="mt-2 text-sm text-steel">
            Every page displays a &quot;Last updated&quot; date. Certification requirements change — when a source
            updates a fee schedule, exam structure, or prerequisite, we aim to reflect that change promptly.
          </p>
        </section>
      </div>
    </div>
  );
}
