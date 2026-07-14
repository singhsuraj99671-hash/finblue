import type { EligibilityInfo } from '@/lib/types';

export function EligibilityTable({ data }: { data: EligibilityInfo }) {
  const rows: [string, string][] = [
    ['Education', data.education],
    ['Work experience', data.workExperience],
    ['Language', data.language],
    ['Other prerequisites', data.prerequisites],
  ];

  return (
    <div>
      <table className="ledger-table">
        <caption className="sr-only">Eligibility requirements</caption>
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label}>
              <th scope="row" className="w-40 align-top">
                {label}
              </th>
              <td className="whitespace-normal font-sans text-sm leading-relaxed text-ink/90">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {data.dataStatus === 'placeholder' && (
        <p className="mt-3 text-xs text-steel">Confirm current requirements directly with the issuing body before relying on this summary.</p>
      )}
    </div>
  );
}
