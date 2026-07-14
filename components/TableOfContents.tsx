export interface TocItem {
  id: string;
  label: string;
}

/** Horizontally-scrollable anchor strip for small screens, where a fixed sidebar would eat the viewport. */
export function MobileToc({ items }: { items: TocItem[] }) {
  return (
    <nav aria-label="Table of contents" className="-mx-6 mb-10 overflow-x-auto border-y border-line px-6 py-3 lg:hidden">
      <ul className="flex gap-5 whitespace-nowrap text-sm">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className="text-steel hover:text-ink">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Sticky sidebar anchor list for large screens. */
export function DesktopToc({ items }: { items: TocItem[] }) {
  return (
    <nav aria-label="Table of contents" className="sticky top-24 hidden lg:block">
      <p className="eyebrow mb-3">On this page</p>
      <ul className="space-y-2 border-l border-line pl-4 text-sm">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className="text-steel hover:text-ink">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
