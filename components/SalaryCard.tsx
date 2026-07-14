import type { Certification } from '@/lib/types';

function formatUSD(value: number | null) {
  if (value === null) return 'Verification required';
  return `$${value.toLocaleString('en-US')}`;
}

/**
 * Per spec: never invent salary numbers. Every unverified figure reads
 * "Verification required" in the UI itself, not just in a footnote --
 * so the placeholder state can't be mistaken for a real (if low) figure.
 */
export function SalaryCard({ cert }: { cert: Certification }) {
  const { entryLevel, midLevel, senior, dataStatus } = cert.salaryImpactUSD;
  const isPlaceholder = dataStatus === 'placeholder';

  return (
    <div className="border border-line p-5">
      <p className="eyebrow mb-4">Indicative salary range (USD)</p>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {[
          ['Entry-level', entryLevel],
          ['Mid-career', midLevel],
          ['Senior', senior],
        ].map(([label, value]) => {
          const formatted = formatUSD(value as number | null);
          const unresolved = value === null;
          return (
            <div key={label as string}>
              <p className={unresolved ? 'font-mono text-sm text-amber' : 'font-mono text-xl text-ink'}>{formatted}</p>
              <p className="mt-1 text-xs text-steel">{label}</p>
            </div>
          );
        })}
      </div>
      {isPlaceholder && (
        <p className="mt-4 border-t border-line pt-3 text-xs text-steel">
          FinBlue does not publish salary estimates until they can be tied to a named, citable survey source. This
          card will populate once that source is confirmed — see the Editorial Policy for how we handle sourcing.
        </p>
      )}
    </div>
  );
}
