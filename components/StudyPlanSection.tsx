import type { Certification } from '@/lib/types';
import { StudyTimeline } from '@/components/StudyTimeline';

export function StudyPlanSection({ cert }: { cert: Certification }) {
  return (
    <div>
      <p className="max-w-prose text-sm leading-relaxed text-steel">{cert.recommendedOrder}</p>
      <div className="mt-8">
        <StudyTimeline cert={cert} />
      </div>
    </div>
  );
}
