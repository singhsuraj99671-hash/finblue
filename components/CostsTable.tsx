import type { MoneyRange } from '@/lib/types';
import type { CostsBreakdown } from '@/lib/types';

function formatMoney(range: MoneyRange) {
  if (range.min === null && range.max === null) return 'Verification required';
  if (range.min === range.max) return `${range.currency} ${range.min?.toLocaleString()}`;
  return `${range.currency} ${range.min?.toLocaleString()}\u2013${range.max?.toLocaleString()}`;
}

export function CostsTable({ costs }: { costs: CostsBreakdown }) {
  const rows: [string, MoneyRange & { perLevel?: boolean }][] = [
    ['Registration', costs.registration],
    ['Exam fees', costs.examFees],
    ['Study material', costs.studyMaterial],
    ['Retake fees', costs.retakeFees],
  ];

  return (
    <div>
      <table className="ledger-table">
        <caption className="sr-only">Cost breakdown</caption>
        <thead>
          <tr>
            <th scope="col">Item</th>
            <th scope="col">Estimated cost</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, range]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td>
                {formatMoney(range)}
                {range.perLevel ? ' / level' : ''}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-xs text-steel">
        Figures are placeholders pending verification against the issuing body&apos;s official fee schedule — always
        confirm current pricing before budgeting.
      </p>
    </div>
  );
}
