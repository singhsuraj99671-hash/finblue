import type { Metadata } from 'next';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { Breadcrumb } from '@/components/Breadcrumb';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Contact',
  description: 'Get in touch with the FinBlue team about corrections, partnerships, or general inquiries.',
  path: '/contact',
});

export default function ContactPage() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="mx-auto max-w-content px-6 py-12">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <Breadcrumb items={crumbs} />
      <h1 className="font-serif text-display-md text-ink">Contact</h1>
      <div className="mt-6 max-w-prose space-y-4 leading-relaxed text-ink/90">
        <p>Spotted an error, or want to suggest a certification we&apos;re missing? Reach us at:</p>
        <p className="font-mono text-ink">hello@finblue.example</p>
        <p className="text-sm text-steel">
          For factual corrections, please include a link to a primary source (the certifying body&apos;s own site)
          where possible — it helps us verify and publish faster.
        </p>
      </div>
    </div>
  );
}
