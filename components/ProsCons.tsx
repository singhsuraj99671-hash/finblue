import type { ProsAndCons } from '@/lib/types';

export function ProsCons({ data }: { data: ProsAndCons }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="border border-signal/30 bg-signalTint/40 p-5">
        <h3 className="font-mono text-xs uppercase tracking-widest text-signal">Pros</h3>
        <ul className="mt-3 space-y-2.5">
          {data.pros.map((item) => (
            <li key={item} className="flex gap-2 text-sm leading-relaxed text-ink/90">
              <span className="mt-0.5 shrink-0 text-signal" aria-hidden="true">
                +
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="border border-rose/30 bg-roseTint/40 p-5">
        <h3 className="font-mono text-xs uppercase tracking-widest text-rose">Cons</h3>
        <ul className="mt-3 space-y-2.5">
          {data.cons.map((item) => (
            <li key={item} className="flex gap-2 text-sm leading-relaxed text-ink/90">
              <span className="mt-0.5 shrink-0 text-rose" aria-hidden="true">
                −
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
