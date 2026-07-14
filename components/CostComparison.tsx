import type { Certification, MoneyRange } from '@/lib/types';

function formatMoney(range: MoneyRange) {
  if (range.min === null && range.max === null) return 'Verification required';
  if (range.min === range.max) return `${range.currency} ${range.min?.toLocaleString()}`;
  return `${range.currency} ${range.min?.toLocaleString()}\u2013${range.max?.toLocaleString()}`;
}

export function CostComparison({ certs }: { certs: [Certification, Certification] }) {
  const rows: ['registration' | 'examFees' | 'studyMaterial' | 'retakeFees', string][] = [
    ['registration', 'Registration'],
    ['examFees', 'Exam fees'],
    ['studyMaterial', 'Study material'],
    ['retakeFees', 'Retake fees'],
  ];

  return (
    <div className="overflow-x-auto">
      <table className="ledger-table min-w-[480px]">
        <thead>
          <tr>
            <th scope="col">Item</th>
            {certs.map((c) => (
              <th key={c.slug} scope="col" className="font-serif text-sm normal-case tracking-normal text-ink">
                {c.shortName}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([key, label]) => (
            <tr key={key}>
              <th scope="row">{label}</th>
              {certs.map((c) => {
                const range = c.costs[key];
                return (
                  <td key={c.slug}>
                    {formatMoney(range)}
                    {'perLevel' in range && range.perLevel ? ' / level' : ''}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-xs text-steel">
        Figures are placeholders pending verification against each issuing body&apos;s official fee schedule.
      </p>
    </div>
  );
}
