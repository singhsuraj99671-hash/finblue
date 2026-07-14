import Link from 'next/link';

const columns = [
  {
    title: 'Explore',
    links: [
      { href: '/certifications', label: 'Certifications' },
      { href: '/categories', label: 'Categories' },
      { href: '/compare', label: 'Compare' },
      { href: '/countries', label: 'Countries' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About' },
      { href: '/contact', label: 'Contact' },
      { href: '/editorial-policy', label: 'Editorial Policy' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/privacy-policy', label: 'Privacy Policy' },
      { href: '/terms', label: 'Terms of Use' },
      { href: '/disclaimer', label: 'Disclaimer' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-content px-6 py-14">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <span className="font-serif text-lg font-semibold text-ink">FinBlue</span>
            <p className="mt-3 max-w-[28ch] text-sm text-steel">
              Independent, source-linked comparisons of global finance certifications.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="eyebrow mb-3">{col.title}</h3>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href as any} className="text-sm text-steel hover:text-ink">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-xs text-steel sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} FinBlue. All certification names are trademarks of their respective issuing bodies.</p>
          <p>Not affiliated with CFA Institute, AICPA, GARP, ACCA, or CFI.</p>
        </div>
      </div>
    </footer>
  );
}
