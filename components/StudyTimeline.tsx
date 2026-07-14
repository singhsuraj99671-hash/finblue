import type { Certification } from '@/lib/types';

export function StudyTimeline({ cert }: { cert: Certification }) {
  const totalWeeks = cert.studyTimeline.reduce((sum, phase) => sum + phase.weeks, 0);

  return (
    <div>
      <p className="eyebrow mb-4">Study Timeline · {totalWeeks} weeks (indicative)</p>
      <ol className="space-y-0">
        {cert.studyTimeline.map((phase, i) => (
          <li key={phase.phase} className="flex gap-4 border-l border-line pb-6 pl-5 last:pb-0" style={{ position: 'relative' }}>
            <span
              className="absolute -left-[5px] top-0.5 h-[9px] w-[9px] rounded-full border-2 border-signal bg-paper"
              aria-hidden="true"
            />
            <div className="flex w-full items-start justify-between gap-4">
              <div>
                <h4 className="font-serif text-base text-ink">{phase.phase}</h4>
                <p className="mt-1 max-w-prose text-sm text-steel">{phase.description}</p>
              </div>
              <span className="whitespace-nowrap font-mono text-xs text-steel">{phase.weeks} wks</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
