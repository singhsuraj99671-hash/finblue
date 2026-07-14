import type { Certification, DecisionMatrixRow } from '@/lib/types';

export function DecisionMatrix({ rows, certs }: { rows: DecisionMatrixRow[]; certs: [Certification, Certification] }) {
  const certBySlug = new Map(certs.map((c) => [c.slug, c]));

  return (
    <table className="ledger-table">
      <caption className="sr-only">Decision matrix</caption>
      <thead>
        <tr>
          <th scope="col">If your goal is…</th>
          <th scope="col">Choose</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => {
          const cert = certBySlug.get(row.recommendedCertSlug);
          return (
            <tr key={row.goal}>
              <td className="font-sans text-sm text-ink/90">{row.goal}</td>
              <td className="font-serif text-sm font-semibold text-signal">{cert?.shortName ?? row.recommendedCertSlug}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
