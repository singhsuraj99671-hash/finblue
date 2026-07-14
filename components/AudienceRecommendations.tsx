import type { AudienceRecommendation } from '@/lib/types';

export function AudienceRecommendations({ items }: { items: AudienceRecommendation[] }) {
  return (
    <div className="divide-y divide-line border-t border-line">
      {items.map((item) => (
        <div key={item.audience} className="grid gap-2 py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
          <h3 className="font-serif text-base text-ink">{item.audience}</h3>
          <p className="text-sm leading-relaxed text-steel">{item.recommendation}</p>
        </div>
      ))}
    </div>
  );
}
