export function KeyDifferences({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 border-b border-line pb-3 text-sm leading-relaxed text-ink/90 last:border-b-0 last:pb-0">
          <span className="mt-0.5 shrink-0 font-mono text-xs text-amber">{'\u2260'}</span>
          {item}
        </li>
      ))}
    </ul>
  );
}
