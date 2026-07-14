import type { Certification } from '@/lib/types';
import { ProsCons } from '@/components/ProsCons';

export function ProsConsComparison({ certs }: { certs: [Certification, Certification] }) {
  return (
    <div className="space-y-8">
      {certs.map((cert) => (
        <div key={cert.slug}>
          <p className="eyebrow mb-3">{cert.shortName}</p>
          <ProsCons data={cert.prosAndCons} />
        </div>
      ))}
    </div>
  );
}
