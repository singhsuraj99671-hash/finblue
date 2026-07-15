import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { countries, getCountryByCode, getCertificationBySlug, getProviderById } from '@/lib/data';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { Breadcrumb } from '@/components/Breadcrumb';
import { DifficultyBadge } from '@/components/DifficultyBadge';
import { JsonLd } from '@/components/JsonLd';

export function generateStaticParams() {
  return countries.map((c) => ({ country: c.code }));
}

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const { country: countryCode } = await params;
  const country = getCountryByCode(countryCode);
  if (!country) return buildMetadata({ title: 'Not found', description: 'Country not found.', path: `/countries/${countryCode}`, noindex: true });
  return buildMetadata({
    title: `Finance Certifications in ${country.name}`,
    description: country.regulatorNotes,
    path: `/countries/${country.code}`,
  });
}

export default async function CountryPage({ params }: { params: Promise<{ country: string }> }) {
  const { country: countryCode } = await params;
  const country = getCountryByCode(countryCode);
  if (!country) notFound();

  // IMPORTANT: link targets must come from country.popularCertSlugs, not from
  // filtering certifications by cert.countryCodes. Those are two different
  // relations (a cert can be "recognized" in a country without being on that
  // country's "popular" list), and only popularCertSlugs is what
  // /countries/[country]/[slug]'s generateStaticParams actually builds pages
  // for. Using the wrong relation here previously produced live links to
  // pages that were never generated -- see DEPLOYMENT.md QA notes.
  const certs = country.popularCertSlugs.map((slug) => getCertificationBySlug(slug)).filter((c): c is NonNullable<typeof c> => Boolean(c));

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Countries', path: '/countries' },
    { name: country.name, path: `/countries/${country.code}` },
  ];

  return (
    <div className="mx-auto max-w-content px-6 py-12">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <Breadcrumb items={crumbs} />
      <p className="eyebrow">{country.region}</p>
      <h1 className="mt-2 font-serif text-display-md text-ink">Finance certifications in {country.name}</h1>
      <p className="mt-4 max-w-prose text-steel">{country.regulatorNotes}</p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certs.map((cert) => {
          const provider = getProviderById(cert.providerId);
          return (
            <Link
              key={cert.slug}
              href={`/countries/${country.code}/${cert.slug}` as any}
              className="group block border border-line p-5 transition-colors hover:border-ink"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <p className="eyebrow">{cert.shortName}</p>
                  <h2 className="mt-1 font-serif text-lg leading-snug text-ink">{cert.name}</h2>
                </div>
                <DifficultyBadge level={cert.difficulty} />
              </div>
              <p className="text-sm leading-relaxed text-steel">{cert.summary}</p>
              <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs text-steel">
                <span>{provider?.name ?? 'Issuing body'}</span>
                <span className="font-mono text-ink group-hover:underline">View in {country.name} →</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
