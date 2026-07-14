import type { Metadata } from 'next';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { Breadcrumb } from '@/components/Breadcrumb';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Disclaimer',
  description: 'FinBlue is an independent, non-affiliated resource; content is informational, not professional advice.',
  path: '/disclaimer',
});

export default function DisclaimerPage() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Disclaimer', path: '/disclaimer' },
  ];

  return (
    <div className="mx-auto max-w-content px-6 py-12">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <Breadcrumb items={crumbs} />
      <h1 className="font-serif text-display-md text-ink">Disclaimer</h1>
      <div className="mt-6 max-w-prose space-y-4 leading-relaxed text-ink/90">
        <p>
          FinBlue is an independent publisher and is not affiliated with, endorsed by, or sponsored by CFA
          Institute, AICPA & CIMA, GARP, ACCA, Corporate Finance Institute, or any other certification body
          named on this site. All certification names, logos, and marks are the property of their respective
          owners.
        </p>
        <p>
          Content on FinBlue — including cost ranges, study-hour estimates, pass rates, and salary figures — is
          informational and may include placeholder or estimated figures pending verification, as noted on the
          relevant page. Always confirm current requirements, fees, and deadlines directly with the issuing
          body before making a decision.
        </p>
        <p>Nothing on this site constitutes financial, tax, legal, or career advice.</p>
      </div>
    </div>
  );
}
