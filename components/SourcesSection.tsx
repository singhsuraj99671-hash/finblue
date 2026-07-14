interface Source {
  title: string;
  url: string;
  retrieved: string;
}

export function SourcesSection({ sources, lastUpdated }: { sources: Source[]; lastUpdated: string }) {
  return (
    <section aria-labelledby="sources-heading" className="border-t border-line pt-6">
      <h2 id="sources-heading" className="eyebrow">
        Sources
      </h2>
      <ul className="mt-3 space-y-1.5">
        {sources.map((s) => (
          <li key={s.url} className="text-sm">
            <a href={s.url} target="_blank" rel="noopener noreferrer nofollow" className="text-signal hover:underline">
              {s.title}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-steel">Last updated {lastUpdated}.</p>
    </section>
  );
}
