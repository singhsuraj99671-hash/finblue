import type { Metadata } from 'next';
import Link from 'next/link';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { categories } from '@/lib/data';
import { Breadcrumb } from '@/components/Breadcrumb';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Categories',
  description: 'Finance certifications grouped by subject area: investment management, accounting, risk, and financial modeling.',
  path: '/categories',
});

export default function CategoriesPage() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Categories', path: '/categories' },
  ];

  return (
    <div className="mx-auto max-w-content px-6 py-12">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <Breadcrumb items={crumbs} />
      <h1 className="font-serif text-display-md text-ink">Categories</h1>
      <p className="mt-4 max-w-prose text-steel">Certifications grouped by the subject area they train you for.</p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/categories/${cat.slug}` as any}
            className="group block border border-line p-5 transition-colors hover:border-ink"
          >
            <h2 className="font-serif text-lg text-ink">{cat.name}</h2>
            <p className="mt-2 text-sm text-steel">{cat.shortDescription}</p>
            <p className="mt-4 font-mono text-xs text-ink group-hover:underline">
              {cat.certificationSlugs.length} certifications →
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
