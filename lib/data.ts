import certificationsRaw from '@/data/certifications.json';
import categoriesRaw from '@/data/categories.json';
import countriesRaw from '@/data/countries.json';
import comparisonsRaw from '@/data/comparisons.json';
import providersRaw from '@/data/providers.json';
import careersRaw from '@/data/careers.json';
import faqRaw from '@/data/faq.json';
import relationshipsRaw from '@/data/relationships.json';
import type {
  Certification,
  Category,
  Country,
  Comparison,
  Provider,
  Career,
  Faq,
  Relationship,
} from '@/lib/types';

// Centralizing every JSON import behind one module means:
// 1. Every route/component gets typed data instead of importing raw JSON directly.
// 2. If the data source ever moves (e.g. JSON -> headless CMS), only this file changes.
// 3. Cross-referencing helpers (getCertificationBySlug, etc.) live in one place,
//    so page components stay declarative and don't re-implement lookups.

export const certifications: Certification[] = certificationsRaw.certifications as Certification[];
export const categories: Category[] = categoriesRaw.categories as Category[];
export const countries: Country[] = countriesRaw.countries as Country[];
export const comparisons: Comparison[] = comparisonsRaw.comparisons as Comparison[];
export const providers: Provider[] = providersRaw.providers as Provider[];
export const careers: Career[] = careersRaw.careers as Career[];
export const faqs: Faq[] = faqRaw.faqs as Faq[];
export const relationships: Relationship[] = relationshipsRaw.relationships as Relationship[];

export function getCertificationBySlug(slug: string): Certification | undefined {
  return certifications.find((c) => c.slug === slug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getCountryByCode(code: string): Country | undefined {
  return countries.find((c) => c.code === code);
}

export function getComparisonBySlug(slug: string): Comparison | undefined {
  return comparisons.find((c) => c.slug === slug);
}

export function getProviderById(id: string): Provider | undefined {
  return providers.find((p) => p.id === id);
}

export function getCertificationsByCategory(categorySlug: string): Certification[] {
  return certifications.filter((c) => c.categorySlug === categorySlug);
}

export function getFaqsByIds(ids: string[]): Faq[] {
  return ids
    .map((id) => faqs.find((f) => f.id === id))
    .filter((f): f is Faq => Boolean(f));
}

export function getRelatedCertifications(slug: string): Certification[] {
  const rel = relationships.find((r) => r.certSlug === slug);
  if (!rel) return [];
  return rel.relatedSlugs
    .map((s) => getCertificationBySlug(s))
    .filter((c): c is Certification => Boolean(c));
}

export function getCareersByCertSlug(certSlug: string): Career[] {
  return careers.filter((c) => c.relatedCertSlugs.includes(certSlug));
}

export const SITE = {
  name: 'FinBlue',
  domain: 'https://www.finblue.com',
  description:
    'Independent comparisons of global finance certifications — CFA, CPA, FRM, ACCA, FMVA and more — to help you choose a credential and plan a finance career.',
  targetCountries: ['us', 'ca', 'uk', 'au', 'sg', 'ae'],
} as const;

/** Approximate reading time from raw text blocks, ~200 wpm, rounded up to whole minutes (min 1). */
export function estimateReadingTime(...blocks: (string | string[])[]): number {
  const words = blocks
    .flat()
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
