import Link from 'next/link';
import type { Certification, Career } from '@/lib/types';

export function CareerOutcomesComparison({
  certs,
  careersByCert,
}: {
  certs: [Certification, Certification];
  careersByCert: [Career[], Career[]];
}) {
  // Zip cert + its careers into pairs up front so the render loop never needs
  // variable-index tuple access (which noUncheckedIndexedAccess flags as possibly undefined).
  const pairs = certs.map((cert, i) => ({ cert, careers: careersByCert[i] ?? [] }));

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {pairs.map(({ cert, careers }) => (
        <div key={cert.slug} className="border border-line p-5">
          <h3 className="font-serif text-lg text-ink">{cert.shortName}</h3>

          <p className="eyebrow mt-4">Typical employers</p>
          <ul className="mt-2 space-y-1 text-sm text-steel">
            {cert.careerOpportunities.typicalEmployers.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>

          <p className="eyebrow mt-4">Industries</p>
          <ul className="mt-2 space-y-1 text-sm text-steel">
            {cert.careerOpportunities.industries.map((ind) => (
              <li key={ind}>{ind}</li>
            ))}
          </ul>

          <p className="eyebrow mt-4">Progression</p>
          <ol className="mt-2 space-y-2">
            {cert.careerOpportunities.progression.map((step) => (
              <li key={step.stage} className="text-sm">
                <span className="font-medium text-ink">{step.stage}</span>
                <span className="text-steel"> — {step.description}</span>
              </li>
            ))}
          </ol>

          {careers.length > 0 && (
            <>
              <p className="eyebrow mt-4">Related career pages</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {careers.map((career) => (
                  <Link
                    key={career.slug}
                    href={`/careers/${career.slug}` as any}
                    className="border border-line px-2.5 py-1 text-xs text-ink hover:border-ink"
                  >
                    {career.title}
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
