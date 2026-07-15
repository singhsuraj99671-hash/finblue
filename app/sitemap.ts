import type { MetadataRoute } from 'next';
import { certifications, categories, countries, comparisons, careers, SITE } from '@/lib/data';

// See app/robots.ts for why this is required under output: 'export' on Next.js 15.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    '',
    '/certifications',
    '/categories',
    '/compare',
    '/countries',
    '/careers',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms',
    '/disclaimer',
    '/editorial-policy',
    '/search',
  ];

  const entries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${SITE.domain}${path}`,
    lastModified: new Date().toISOString(),
    changeFrequency: path === '' ? 'daily' : 'weekly',
    priority: path === '' ? 1 : 0.7,
  }));

  for (const cert of certifications) {
    entries.push({
      url: `${SITE.domain}/certifications/${cert.slug}`,
      lastModified: cert.lastUpdated,
      changeFrequency: 'weekly',
      priority: 0.9,
    });
  }

  // IMPORTANT: /countries/[country]/[slug] is only statically generated for
  // (country, cert) pairs where the cert appears in that country's own
  // popularCertSlugs -- see generateStaticParams in
  // app/countries/[country]/[slug]/page.tsx. A cert's own countryCodes list
  // is broader (where it's *recognized*) than any one country's *popular*
  // list, so this loop must mirror generateStaticParams exactly, or the
  // sitemap will advertise URLs that were never actually built.
  for (const country of countries) {
    for (const slug of country.popularCertSlugs) {
      const cert = certifications.find((c) => c.slug === slug);
      if (!cert) continue;
      entries.push({
        url: `${SITE.domain}/countries/${country.code}/${slug}`,
        lastModified: cert.lastUpdated,
        changeFrequency: 'weekly',
        priority: 0.6,
      });
    }
  }

  for (const category of categories) {
    entries.push({
      url: `${SITE.domain}/categories/${category.slug}`,
      changeFrequency: 'weekly',
      priority: 0.6,
    });
  }

  for (const country of countries) {
    entries.push({
      url: `${SITE.domain}/countries/${country.code}`,
      changeFrequency: 'weekly',
      priority: 0.6,
    });
  }

  for (const cmp of comparisons) {
    entries.push({
      url: `${SITE.domain}/compare/${cmp.slug}`,
      lastModified: cmp.lastUpdated,
      changeFrequency: 'weekly',
      priority: 0.7,
    });
  }

  for (const career of careers) {
    entries.push({
      url: `${SITE.domain}/careers/${career.slug}`,
      changeFrequency: 'monthly',
      priority: 0.5,
    });
  }

  return entries;
}
