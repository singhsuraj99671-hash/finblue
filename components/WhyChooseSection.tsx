import type { WhyChoose } from '@/lib/types';

export function WhyChooseSection({ data, shortName }: { data: WhyChoose; shortName: string }) {
  return (
    <div>
      <p className="max-w-prose leading-relaxed text-ink/90">{data.overview}</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        <div>
          <h3 className="font-serif text-base text-ink">Advantages</h3>
          <ul className="mt-3 space-y-2">
            {data.advantages.map((item) => (
              <li key={item} className="flex gap-2 text-sm leading-relaxed text-steel">
                <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-serif text-base text-ink">Best suited for</h3>
          <ul className="mt-3 space-y-2">
            {data.bestFor.map((item) => (
              <li key={item} className="flex gap-2 text-sm leading-relaxed text-steel">
                <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-serif text-base text-ink">Consider avoiding {shortName} if</h3>
          <ul className="mt-3 space-y-2">
            {data.avoidIf.map((item) => (
              <li key={item} className="flex gap-2 text-sm leading-relaxed text-steel">
                <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-rose" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
