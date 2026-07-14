import Link from 'next/link';
import type { Comparison, Country, Career } from '@/lib/types';

export function RelatedContentGrid({
  comparisons,
  countries,
  careers,
}: {
  comparisons: Comparison[];
  countries: Country[];
  careers: Career[];
}) {
  const columns = [
    {
      title: 'Comparisons',
      items: comparisons.map((c) => ({ label: c.title, href: `/compare/${c.slug}` })),
    },
    {
      title: 'By country',
      items: countries.map((c) => ({ label: c.name, href: `/countries/${c.code}` })),
    },
    {
      title: 'Related careers',
      items: careers.map((c) => ({ label: c.title, href: `/careers/${c.slug}` })),
    },
  ].filter((col) => col.items.length > 0);

  if (columns.length === 0) return null;

  return (
    <div className="grid gap-8 sm:grid-cols-3">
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
