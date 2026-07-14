import type { Certification } from '@/lib/types';
import { getProviderById } from '@/lib/data';

export function ComparisonSources({ certs, lastUpdated }: { certs: [Certification, Certification]; lastUpdated: string }) {
  const seen = new Set<string>();
  const sources: { title: string; url: string }[] = [];

  for (const cert of certs) {
    const provider = getProviderById(cert.providerId);
    if (provider && !seen.has(provider.website)) {
      seen.add(provider.website);
      sources.push({ title: `${provider.name} \u2014 official site`, url: provider.website });
    }
    for (const s of cert.sources) {
      if (!seen.has(s.url)) {
        seen.add(s.url);
        sources.push({ title: s.title, url: s.url });
      }
    }
  }

  return (
    <div>
      <ul className="space-y-1.5">
        {sources.map((s) => (
          <li key={s.url} className="text-sm">
            <a href={s.url} target="_blank" rel="noopener noreferrer nofollow" className="text-signal hover:underline">
              {s.title}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-steel">Last updated {lastUpdated}.</p>
    </div>
  );
}
