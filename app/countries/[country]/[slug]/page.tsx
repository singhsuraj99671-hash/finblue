import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  countries,
  getCountryByCode,
  getCertificationBySlug,
  getProviderById,
} from '@/lib/data';
import { buildMetadata, breadcrumbSchema, articleSchema } from '@/lib/seo';
import { Breadcrumb } from '@/components/Breadcrumb';
import { DifficultyBadge } from '@/components/DifficultyBadge';
import { QuickFactsTable } from '@/components/QuickFactsTable';
import { SourcesSection } from '@/components/SourcesSection';
import { JsonLd } from '@/components/JsonLd';

export function generateStaticParams() {
  const params: { country: string; slug: string }[] = [];
  for (const country of countries) {
    for (const slug of country.popularCertSlugs) {
      params.push({ country: country.code, slug });
    }
  }
  return params;
}

function getData(countryCode: string, slug: string) {
  const country = getCountryByCode(countryCode);
  const cert = getCertificationBySlug(slug);
  if (!country || !cert || !cert.countryCodes.includes(countryCode)) return null;
  return { country, cert };
}

export async function generateMetadata({ params }: { params: Promise<{ country: string; slug: string }> }): Promise<Metadata> {
  const { country: countryCode, slug } = await params;
  const data = getData(countryCode, slug);
  if (!data) {
    return buildMetadata({
      title: 'Not found',
      description: 'Certification not found for this country.',
      path: `/countries/${countryCode}/${slug}`,
      noindex: true,
    });
  }
  const { country, cert } = data;
  return buildMetadata({
    title: `${cert.shortName} in ${country.name}`,
    description: `${cert.name} recognition, cost, and requirements for candidates in ${country.name}.`,
    path: `/countries/${country.code}/${cert.slug}`,
    ogType: 'article',
  });
}

export default async function CountryCertificationPage({ params }: { params: Promise<{ country: string; slug: string }> }) {
  const { country: countryCode, slug } = await params;
  const data = getData(countryCode, slug);
  if (!data) notFound();
  const { country, cert } = data;
  const provider = getProviderById(cert.providerId);

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Countries', path: '/countries' },
    { name: country.name, path: `/countries/${country.code}` },
    { name: cert.shortName, path: `/countries/${country.code}/${cert.slug}` },
  ];

  return (
    <div className="mx-auto max-w-content px-6 py-12">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd
        data={articleSchema({
          headline: `${cert.shortName} in ${country.name}`,
          description: cert.summary,
          path: `/countries/${country.code}/${cert.slug}`,
          lastUpdated: cert.lastUpdated,
        })}
      />
      <Breadcrumb items={crumbs} />

      <p className="eyebrow">{country.name}</p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h1 className="font-serif text-display-md text-ink">
          {cert.name} <span className="text-steel">in {country.name}</span>
        </h1>
        <DifficultyBadge level={cert.difficulty} />
      </div>

      <p className="mt-4 max-w-prose text-lg leading-relaxed text-steel">{cert.summary}</p>

      <div className="mt-6 max-w-prose border border-line p-5">
        <h2 className="eyebrow mb-2">{country.name}-specific notes</h2>
        <p className="text-sm leading-relaxed text-ink/90">{country.regulatorNotes}</p>
      </div>

      <section className="mt-10">
        <h2 className="font-serif text-display-sm text-ink">Quick facts</h2>
        <div className="mt-5">
          <QuickFactsTable cert={cert} />
        </div>
      </section>

      {provider && (
        <p className="mt-8 text-sm text-steel">
          Issued globally by{' '}
          <a href={provider.website} target="_blank" rel="noopener noreferrer nofollow" className="text-signal hover:underline">
            {provider.name}
          </a>
          . See the{' '}
          <a href={`/certifications/${cert.slug}`} className="text-signal hover:underline">
            full {cert.shortName} profile
          </a>{' '}
          for global study timeline and FAQs.
        </p>
      )}

      <div className="mt-10">
        <SourcesSection sources={cert.sources} lastUpdated={cert.lastUpdated} />
      </div>
    </div>
  );
}
