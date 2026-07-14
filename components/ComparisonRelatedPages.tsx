import Link from 'next/link';
import type { Certification, Career, Country, Category, Comparison } from '@/lib/types';

export function ComparisonRelatedPages({
  certs,
  careers,
  countries,
  categories,
  otherComparisons,
}: {
  certs: [Certification, Certification];
  careers: Career[];
  countries: Country[];
  categories: Category[];
  otherComparisons: Comparison[];
}) {
  const columns = [
    {
      title: 'Certification pages',
      items: certs.map((c) => ({ label: c.name, href: `/certifications/${c.slug}` })),
    },
    {
      title: 'Career pages',
      items: careers.map((c) => ({ label: c.title, href: `/careers/${c.slug}` })),
    },
    {
      title: 'Country pages',
      items: countries.map((c) => ({ label: c.name, href: `/countries/${c.code}` })),
    },
    {
      title: 'Category pages',
      items: categories.map((c) => ({ label: c.name, href: `/categories/${c.slug}` })),
    },
    {
      title: 'Other comparisons',
      items: otherComparisons.map((c) => ({ label: c.title, href: `/compare/${c.slug}` })),
    },
  ].filter((col) => col.items.length > 0);

  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {columns.map((col) => (
        <div key={col.title}>
          <h3 className="eyebrow mb-3">{col.title}</h3>
          <ul className="space-y-2">
            {col.items.map((item) => (
              <li key={item.href}>
                <Link href={item.href as any} className="text-sm text-ink hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
