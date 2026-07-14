import { certifications, categories, countries, comparisons, careers } from '@/lib/data';
import type { SearchDoc } from '@/lib/types';

/**
 * Builds a flat, JSON-serializable search index at build time.
 * Shipped to the client as a static asset and filtered in-memory --
 * no API route, no server, fast enough for a dataset of this size
 * (hundreds to low thousands of certifications) without a search service.
 */
export function buildSearchIndex(): SearchDoc[] {
  const docs: SearchDoc[] = [];

  for (const c of certifications) {
    docs.push({
      type: 'certification',
      slug: c.slug,
      title: c.name,
      description: c.summary,
      url: `/certifications/${c.slug}`,
    });
  }

  for (const cat of categories) {
    docs.push({
      type: 'category',
      slug: cat.slug,
      title: cat.name,
      description: cat.shortDescription,
      url: `/categories/${cat.slug}`,
    });
  }

  for (const country of countries) {
    docs.push({
      type: 'country',
      slug: country.code,
      title: country.name,
      description: country.regulatorNotes,
      url: `/countries/${country.code}`,
    });
  }

  for (const cmp of comparisons) {
    docs.push({
      type: 'comparison',
      slug: cmp.slug,
      title: cmp.title,
      description: cmp.summary,
      url: `/compare/${cmp.slug}`,
    });
  }

  for (const career of careers) {
    docs.push({
      type: 'career',
      slug: career.slug,
      title: career.title,
      description: career.description,
      url: `/careers/${career.slug}`,
    });
  }

  return docs;
}

/** Simple, dependency-free relevance scoring: title matches rank above description matches. */
export function searchIndex(docs: SearchDoc[], query: string): SearchDoc[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  return docs
    .map((doc) => {
      const title = doc.title.toLowerCase();
      const desc = doc.description.toLowerCase();
      let score = 0;
      if (title === q) score += 100;
      else if (title.startsWith(q)) score += 60;
      else if (title.includes(q)) score += 30;
      if (desc.includes(q)) score += 10;
      return { doc, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.doc);
}
