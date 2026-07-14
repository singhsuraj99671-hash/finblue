import type { Metadata } from 'next';
import { SITE } from '@/lib/data';

interface PageSeoInput {
  title: string;
  description: string;
  path: string; // e.g. "/certifications/cfa"
  ogType?: 'website' | 'article';
  noindex?: boolean;
}

/**
 * Single builder for every page's <Metadata>. Keeping this in one place
 * guarantees title/description/canonical/OG/Twitter are never forgotten
 * on a new route -- pages just pass content, not boilerplate.
 */
export function buildMetadata({ title, description, path, ogType = 'website', noindex = false }: PageSeoInput): Metadata {
  const url = `${SITE.domain}${path}`;
  const fullTitle = path === '/' ? `${SITE.name} — Global Finance Certification Comparisons` : `${title} | ${SITE.name}`;
  // A real, extension-correct static PNG (app/favicon.ico + public/og-image.png) rather than a
  // dynamically-generated next/og route: static hosts like Cloudflare Pages serve files by
  // extension-based MIME type, and an extensionless generated route risks being served as
  // application/octet-stream, which several social platforms silently reject as a preview image.
  const ogImage = { url: `${SITE.domain}/og-image.png`, width: 1200, height: 630, alt: `${SITE.name} — Global Finance Certification Intelligence` };

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: url,
    },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE.name,
      type: ogType,
      locale: 'en_US',
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}

// ---- JSON-LD builders ----------------------------------------------------
// Each function returns a plain object; render with <JsonLd data={...} />.

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    url: SITE.domain,
    description: SITE.description,
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: SITE.domain,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE.domain}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE.domain}${item.path}`,
    })),
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  if (items.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function articleSchema(input: { headline: string; description: string; path: string; lastUpdated: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.headline,
    description: input.description,
    url: `${SITE.domain}${input.path}`,
    dateModified: input.lastUpdated,
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
    },
  };
}

/**
 * ItemList schema naming the two credentials being compared -- helps search
 * engines understand a /compare/[slug] page is specifically about these two
 * named credentials, distinct from a single-credential Article/Credential page.
 */
export function comparisonItemListSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      url: `${SITE.domain}${item.path}`,
    })),
  };
}
/**
 * The semantically correct schema.org type for a certification/credential page --
 * more specific than generic Article, and what search engines increasingly prefer
 * for "should I get this certification" style queries.
 */
export function credentialSchema(input: {
  name: string;
  description: string;
  path: string;
  providerName: string;
  providerUrl: string;
  competencyRequired?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOccupationalCredential',
    name: input.name,
    description: input.description,
    url: `${SITE.domain}${input.path}`,
    credentialCategory: 'certification',
    recognizedBy: {
      '@type': 'Organization',
      name: input.providerName,
      url: input.providerUrl,
    },
    ...(input.competencyRequired ? { competencyRequired: input.competencyRequired } : {}),
  };
}
