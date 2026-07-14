type AdSlot = 'leaderboard' | 'in-article' | 'sidebar' | 'mobile-anchor';

const dimensions: Record<AdSlot, string> = {
  leaderboard: 'h-[90px] w-full max-w-[728px]',
  'in-article': 'h-[250px] w-full max-w-[336px]',
  sidebar: 'h-[600px] w-full max-w-[300px]',
  'mobile-anchor': 'h-[50px] w-full',
};

/**
 * Reserves layout space for a future AdSense unit without integrating the
 * AdSense script yet (per brief: placement only, no live ads in V1).
 * Fixed dimensions prevent CLS once real ad units are dropped in.
 */
export function AdPlaceholder({ slot, label }: { slot: AdSlot; label?: string }) {
  return (
    <div
      className={`mx-auto flex items-center justify-center border border-dashed border-line bg-paper text-xs text-steel ${dimensions[slot]}`}
      role="complementary"
      aria-label="Advertisement placeholder"
    >
      {label ?? `Ad placeholder · ${slot}`}
    </div>
  );
}
