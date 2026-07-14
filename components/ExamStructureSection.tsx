import type { ExamStructure } from '@/lib/types';

export function ExamStructureSection({ data }: { data: ExamStructure }) {
  return (
    <div className="space-y-8">
      {data.levels.map((level) => (
        <div key={level.name} className="border border-line p-5">
          <h3 className="font-serif text-lg text-ink">{level.name}</h3>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="eyebrow">Subjects covered</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {level.subjects.map((s) => (
                  <span key={s} className="border border-line px-2 py-0.5 font-mono text-xs text-ink">
                    {s}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Format</dt>
              <dd className="mt-2 text-sm text-ink/90">{level.format}</dd>
              <dt className="eyebrow mt-3">Passing requirement</dt>
              <dd className="mt-2 text-sm text-ink/90">{level.passingRequirement}</dd>
            </div>
          </dl>
        </div>
      ))}
      <p className="text-sm text-steel">
        <span className="eyebrow mr-2">Exam windows</span>
        {data.examWindows}
      </p>
      {data.dataStatus === 'placeholder' && (
        <p className="text-xs text-steel">
          Exam structure summarized from public program descriptions; confirm exact syllabus weightings and passing
          standards with the official candidate handbook before relying on this for exam prep.
        </p>
      )}
    </div>
  );
}
