import Link from 'next/link';
import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { certifications, categories, countries, SITE } from '@/lib/data';
import { CertificationCard } from '@/components/CertificationCard';
import { CountryCard } from '@/components/CountryCard';
import { AdPlaceholder } from '@/components/AdPlaceholder';

export const metadata: Metadata = buildMetadata({
  title: 'Home',
  description: SITE.description,
  path: '/',
});

export default function HomePage() {
  const featured = certifications.slice(0, 4);

  return (
    <div>
      {/* Hero: the thesis of the product, stated plainly like a doc-site intro, not a marketing gradient. */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-content px-6 py-20">
          <p className="eyebrow">Global finance certification intelligence</p>
          <h1 className="mt-4 max-w-[18ch] font-serif text-display-lg text-ink">
            Choose your finance credential with evidence, not guesswork.
          </h1>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-steel">
            FinBlue compares CFA, CPA, FRM, ACCA, FMVA and other finance certifications side by side —
            cost, timeline, difficulty, and recognition across the US, Canada, UK, Australia, Singapore, and the UAE.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/certifications"
              className="border border-ink bg-ink px-5 py-2.5 text-sm text-paper transition-opacity hover:opacity-85"
            >
              Browse certifications
            </Link>
            <Link
              href="/compare"
              className="border border-line px-5 py-2.5 text-sm text-ink transition-colors hover:border-ink"
            >
              Compare two credentials
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-content px-6 py-16">
        <div className="flex items-end justify-between">
          <h2 className="font-serif text-display-sm text-ink">Featured certifications</h2>
          <Link href="/certifications" className="font-mono text-xs text-steel hover:text-ink">
            View all →
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((cert) => (
            <CertificationCard key={cert.slug} cert={cert} />
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-content px-6">
        <AdPlaceholder slot="leaderboard" />
      </div>

      <section className="mx-auto max-w-content px-6 py-16">
        <h2 className="font-serif text-display-sm text-ink">Browse by category</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}` as any}
              className="group block border border-line p-5 transition-colors hover:border-ink"
            >
              <h3 className="font-serif text-lg text-ink">{cat.name}</h3>
              <p className="mt-2 text-sm text-steel">{cat.shortDescription}</p>
              <p className="mt-4 font-mono text-xs text-ink group-hover:underline">
                {cat.certificationSlugs.length} certifications →
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-content px-6 pb-20">
        <h2 className="font-serif text-display-sm text-ink">Browse by country</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map((country) => (
            <CountryCard key={country.code} country={country} />
          ))}
        </div>
      </section>
    </div>
  );
}
