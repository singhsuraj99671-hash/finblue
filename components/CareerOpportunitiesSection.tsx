import Link from 'next/link';
import type { Career } from '@/lib/types';
import type { CareerOpportunities } from '@/lib/types';

export function CareerOpportunitiesSection({ data, careers }: { data: CareerOpportunities; careers: Career[] }) {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <div>
        <h3 className="font-serif text-base text-ink">Typical employers</h3>
        <ul className="mt-3 space-y-1.5 text-sm text-steel">
          {data.typicalEmployers.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>

        <h3 className="mt-6 font-serif text-base text-ink">Industries</h3>
        <ul className="mt-3 space-y-1.5 text-sm text-steel">
          {data.industries.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-serif text-base text-ink">Career progression</h3>
        <ol className="mt-3 space-y-4">
          {data.progression.map((step, i) => (
            <li key={step.stage} className="flex gap-3">
              <span className="font-mono text-xs text-steel">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <p className="text-sm font-medium text-ink">{step.stage}</p>
                <p className="mt-0.5 text-sm text-steel">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {careers.length > 0 && (
        <div className="sm:col-span-2">
          <h3 className="font-serif text-base text-ink">Related career profiles</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {careers.map((career) => (
              <Link
                key={career.slug}
                href={`/careers/${career.slug}` as any}
                className="border border-line px-3 py-1.5 text-sm text-ink transition-colors hover:border-ink"
              >
                {career.title}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
