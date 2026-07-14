import type { Metadata } from 'next';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { Breadcrumb } from '@/components/Breadcrumb';
import { SearchBox } from '@/components/SearchBox';
import { buildSearchIndex } from '@/lib/search';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Search',
  description: 'Search FinBlue for certifications, categories, comparisons, and countries.',
  path: '/search',
});

export default function SearchPage() {
  const index = buildSearchIndex();
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Search', path: '/search' },
  ];

  return (
    <div className="mx-auto max-w-content px-6 py-12">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <Breadcrumb items={crumbs} />
      <h1 className="font-serif text-display-md text-ink">Search</h1>
      <p className="mt-4 max-w-prose text-steel">
        Instant, local search across every certification, category, comparison, and country on FinBlue.
      </p>
      <div className="mt-8 max-w-2xl">
        <SearchBox index={index} autoFocus />
      </div>
    </div>
  );
}
