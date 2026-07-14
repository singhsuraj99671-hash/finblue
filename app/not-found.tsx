import type { Metadata } from 'next';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Page Not Found',
  description: "The page you're looking for doesn't exist or may have moved.",
  path: '/404',
  noindex: true,
});

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-content flex-col items-start px-6 py-24">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 font-serif text-display-md text-ink">This page doesn&apos;t exist.</h1>
      <p className="mt-4 max-w-prose text-steel">
        The certification, comparison, or country page you&apos;re looking for may have moved or been renamed.
      </p>
      <div className="mt-8 flex gap-4">
        <Link href="/" className="border border-ink bg-ink px-5 py-2.5 text-sm text-paper hover:opacity-85">
          Back to home
        </Link>
        <Link href="/search" className="border border-line px-5 py-2.5 text-sm text-ink hover:border-ink">
          Search FinBlue
        </Link>
      </div>
    </div>
  );
}
