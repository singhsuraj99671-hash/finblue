import type { Difficulty } from '@/lib/types';

const styles: Record<Difficulty, string> = {
  Low: 'text-signal bg-signalTint',
  Medium: 'text-amber bg-amberTint',
  High: 'text-amber bg-amberTint',
  'Very High': 'text-rose bg-roseTint',
};

export function DifficultyBadge({ level }: { level: Difficulty }) {
  return (
    <span
      className={`inline-flex items-center rounded-sm px-2 py-0.5 font-mono text-[0.7rem] uppercase tracking-wide ${styles[level]}`}
    >
      {level}
    </span>
  );
}
