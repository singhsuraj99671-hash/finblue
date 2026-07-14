'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { SearchDoc } from '@/lib/types';
import { searchIndex } from '@/lib/search';

const typeLabels: Record<SearchDoc['type'], string> = {
  certification: 'Certification',
  category: 'Category',
  country: 'Country',
  comparison: 'Comparison',
  career: 'Career',
};

export function SearchBox({ index, autoFocus = false }: { index: SearchDoc[]; autoFocus?: boolean }) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => searchIndex(index, query).slice(0, 20), [index, query]);

  return (
    <div>
      <label htmlFor="finblue-search" className="sr-only">
        Search certifications, categories, and countries
      </label>
      <input
        id="finblue-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoFocus={autoFocus}
        placeholder="Search CFA, risk management, Singapore…"
        className="w-full border border-line bg-paper px-4 py-3 text-base text-ink placeholder:text-steel focus:border-ink"
      />

      {query.trim() && (
        <div className="mt-4">
          <p className="mb-3 text-xs text-steel">
            {results.length} result{results.length === 1 ? '' : 's'}
          </p>
          <ul className="divide-y divide-line border-t border-line">
            {results.map((r) => (
              <li key={`${r.type}-${r.slug}`} className="py-3">
                <Link href={r.url as any} className="group block">
                  <p className="eyebrow">{typeLabels[r.type]}</p>
                  <p className="mt-0.5 font-serif text-base text-ink group-hover:underline">{r.title}</p>
                  <p className="mt-0.5 line-clamp-1 text-sm text-steel">{r.description}</p>
                </Link>
              </li>
            ))}
            {results.length === 0 && <li className="py-6 text-sm text-steel">No results. Try a different term.</li>}
          </ul>
        </div>
      )}
    </div>
  );
}
