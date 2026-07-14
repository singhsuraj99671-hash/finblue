import type { Metadata } from 'next';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { countries } from '@/lib/data';
import { Breadcrumb } from '@/components/Breadcrumb';
import { CountryCard } from '@/components/CountryCard';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Countries',
  description: 'Finance certification recognition and licensing notes by country: US, Canada, UK, Australia, Singapore, and UAE.',
  path: '/countries',
});

export default function CountriesPage() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Countries', path: '/countries' },
  ];

  return (
    <div className="mx-auto max-w-content px-6 py-12">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <Breadcrumb items={crumbs} />
      <h1 className="font-serif text-display-md text-ink">Countries</h1>
      <p className="mt-4 max-w-prose text-steel">
        How finance certifications are recognized, licensed, or preferred across FinBlue&apos;s six target markets.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {countries.map((country) => (
          <CountryCard key={country.code} country={country} />
        ))}
      </div>
    </div>
  );
}
