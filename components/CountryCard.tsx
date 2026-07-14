import Link from 'next/link';
import type { Country } from '@/lib/types';

export function CountryCard({ country }: { country: Country }) {
  return (
    <Link
      href={`/countries/${country.code}` as any}
      className="group block border border-line p-5 transition-colors hover:border-ink"
    >
      <p className="eyebrow">{country.region}</p>
      <h3 className="mt-1 font-serif text-lg text-ink">{country.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-steel">{country.regulatorNotes}</p>
      <p className="mt-4 font-mono text-xs text-ink group-hover:underline">
        {country.popularCertSlugs.length} certifications tracked →
      </p>
    </Link>
  );
}
