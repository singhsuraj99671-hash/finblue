import Link from 'next/link';

const links = [
  { href: '/certifications', label: 'Certifications' },
  { href: '/categories', label: 'Categories' },
  { href: '/compare', label: 'Compare' },
  { href: '/countries', label: 'Countries' },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-content items-center justify-between px-6">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-serif text-lg font-semibold tracking-tight text-ink">FinBlue</span>
          <span className="hidden font-mono text-[0.65rem] uppercase tracking-widest text-steel sm:inline">
            certification intelligence
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href as any}
              className="text-sm text-steel transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/search"
          className="flex items-center gap-2 rounded border border-line px-3 py-1.5 text-sm text-steel transition-colors hover:border-ink hover:text-ink"
          aria-label="Search FinBlue"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
            <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="hidden sm:inline">Search</span>
        </Link>
      </div>
    </header>
  );
}
