import type { ReactNode } from 'react';
import type { Certification } from '@/lib/types';
import { getProviderById, getCategoryBySlug, getCountryByCode } from '@/lib/data';
import { DifficultyBadge } from '@/components/DifficultyBadge';

export function AtAGlanceTable({ certs }: { certs: [Certification, Certification] }) {
  const rows: { label: string; render: (c: Certification) => ReactNode }[] = [
    { label: 'Provider', render: (c) => getProviderById(c.providerId)?.name ?? '\u2014' },
    { label: 'Career focus', render: (c) => getCategoryBySlug(c.categorySlug)?.name ?? '\u2014' },
    { label: 'Exam levels', render: (c) => String(c.examStructure.levels.length) },
    {
      label: 'Study time',
      render: (c) => `${c.estimatedStudyHours.min}\u2013${c.estimatedStudyHours.max} hrs${c.estimatedStudyHours.perLevel ? ' / level' : ''}`,
    },
    {
      label: 'Recognition',
      render: (c) =>
        c.countryCodes
          .map((code) => getCountryByCode(code)?.name)
          .filter(Boolean)
          .join(', '),
    },
    { label: 'Difficulty', render: (c) => <DifficultyBadge level={c.difficulty} /> },
    { label: 'Duration', render: (c) => `${c.typicalCompletionYears.min}\u2013${c.typicalCompletionYears.max} yrs` },
    { label: 'Typical candidates', render: (c) => c.whyChoose.bestFor[0] ?? '\u2014' },
  ];

  return (
    <div className="overflow-x-auto">
      <table className="ledger-table min-w-[560px]">
        <thead>
          <tr>
            <th scope="col">Attribute</th>
            {certs.map((c) => (
              <th key={c.slug} scope="col" className="font-serif text-sm normal-case tracking-normal text-ink">
                {c.shortName}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row" className="font-sans text-xs uppercase tracking-wide text-steel">
                {row.label}
              </th>
              {certs.map((c) => (
                <td key={c.slug} className="align-top">
                  {row.render(c)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
