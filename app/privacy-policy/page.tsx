import type { Metadata } from 'next';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { Breadcrumb } from '@/components/Breadcrumb';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Privacy Policy',
  description: "FinBlue's privacy policy covering data collection, cookies, and third-party advertising.",
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/privacy-policy' },
  ];

  return (
    <div className="mx-auto max-w-content px-6 py-12">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <Breadcrumb items={crumbs} />
      <h1 className="font-serif text-display-md text-ink">Privacy Policy</h1>
      <div className="mt-6 max-w-prose space-y-6 leading-relaxed text-ink/90">
        <section>
          <h2 className="font-serif text-lg text-ink">Information we collect</h2>
          <p className="mt-2 text-sm text-steel">
            [Placeholder — to be finalized with legal review.] FinBlue itself does not require account creation
            and does not collect personal information beyond standard web server logs and, where enabled,
            aggregated analytics.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-lg text-ink">Advertising and cookies</h2>
          <p className="mt-2 text-sm text-steel">
            FinBlue plans to use Google AdSense to support the site. AdSense and similar ad networks may use
            cookies or similar technologies to serve ads based on prior visits. You can opt out of personalized
            advertising through Google&apos;s Ads Settings.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-lg text-ink">Affiliate links</h2>
          <p className="mt-2 text-sm text-steel">
            Some links on FinBlue may be affiliate links, meaning FinBlue may earn a commission if you make a
            purchase or sign up through them, at no additional cost to you. This does not affect our editorial
            independence — see our Editorial Policy.
          </p>
        </section>
        <p className="text-xs text-steel">Last updated: [placeholder date]. This policy will be finalized before public launch.</p>
      </div>
    </div>
  );
}
