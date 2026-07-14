import type { Certification } from '@/lib/types';

function formatUSD(value: number | null) {
  if (value === null) return 'Verification required';
  return `$${value.toLocaleString('en-US')}`;
}

export function SalaryComparison({ certs }: { certs: [Certification, Certification] }) {
  const bands: ['entryLevel' | 'midLevel' | 'senior', string][] = [
    ['entryLevel', 'Entry-level'],
    ['midLevel', 'Mid-career'],
    ['senior', 'Senior'],
  ];

  return (
    <div className="overflow-x-auto">
      <table className="ledger-table min-w-[480px]">
        <thead>
          <tr>
            <th scope="col">Career stage</th>
            {certs.map((c) => (
              <th key={c.slug} scope="col" className="font-serif text-sm normal-case tracking-normal text-ink">
                {c.shortName}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {bands.map(([key, label]) => (
            <tr key={key}>
              <th scope="row">{label}</th>
              {certs.map((c) => {
                const value = c.salaryImpactUSD[key];
                return (
                  <td key={c.slug} className={value === null ? 'text-amber' : undefined}>
                    {formatUSD(value)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-xs text-steel">
        FinBlue does not publish salary estimates until they can be tied to a named, citable survey source — see
        the Editorial Policy for how sourcing works.
      </p>
    </div>
  );
}
