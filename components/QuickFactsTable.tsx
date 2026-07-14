import type { Certification } from '@/lib/types';
import { getProviderById, getCategoryBySlug, getCountryByCode } from '@/lib/data';

function formatRange(min: number, max: number, unit: string, dataStatus?: string) {
  const suffix = dataStatus === 'placeholder' ? ' *' : '';
  return `${min}–${max} ${unit}${suffix}`;
}

/**
 * Quick Facts spec: Provider, Category, Exam Levels, Typical Duration, Recognition,
 * Average Completion Time, Study Hours — matches the flagship certification-page template.
 */
export function QuickFactsTable({ cert }: { cert: Certification }) {
  const provider = getProviderById(cert.providerId);
  const category = getCategoryBySlug(cert.categorySlug);
  const recognitionNames = cert.countryCodes
    .map((code) => getCountryByCode(code)?.name)
    .filter((n): n is string => Boolean(n));

  const rows: [string, string][] = [
    ['Provider', provider?.name ?? '—'],
    ['Category', category?.name ?? '—'],
    ['Exam levels', String(cert.examStructure.levels.length)],
    ['Typical duration', formatRange(cert.typicalCompletionYears.min, cert.typicalCompletionYears.max, 'years', cert.typicalCompletionYears.dataStatus)],
    ['Recognition', recognitionNames.join(', ')],
    [
      'Average completion time',
      formatRange(
        cert.estimatedStudyHours.min,
        cert.estimatedStudyHours.max,
        cert.estimatedStudyHours.perLevel ? 'hrs / level' : 'hrs total',
        cert.estimatedStudyHours.dataStatus
      ),
    ],
    ['Study hours', formatRange(cert.estimatedStudyHours.min, cert.estimatedStudyHours.max, 'hrs', cert.estimatedStudyHours.dataStatus)],
  ];

  return (
    <div>
      <table className="ledger-table">
        <caption className="sr-only">Quick facts for {cert.name}</caption>
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {rows.some(([, v]) => v.includes('*')) && (
        <p className="mt-3 text-xs text-steel">* Placeholder range pending verification against the issuing body — see Sources below.</p>
      )}
    </div>
  );
}
