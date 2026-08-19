'use client';

import { useCart } from '@/lib/cart-context';

const links = [
  { href: '#repository', label: 'Wardrobe' },
  { href: '#construction', label: 'Construction' },
  { href: '#advisor', label: 'Fit Advisor' },
  { href: '#commits', label: 'Reviews' },
];

export default function Header() {
  const { items, openCart } = useCart();
  const count = items.reduce((s, i) => s + i.qty, 0);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-obsidian/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-baseline gap-2">
          <span className="font-display text-xl font-bold tracking-tight text-wool-50">GitKnit</span>
          <span className="hidden font-mono text-[0.65rem] text-indigo-glow sm:inline">v4.2.0</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-wool-100/70 transition hover:text-wool-50"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#repository"
            className="hidden rounded-full border border-line px-4 py-2 font-mono text-[0.7rem] uppercase tracking-wider text-wool-100/80 transition hover:border-indigo-glow hover:text-wool-50 sm:inline-block"
          >
            git clone
          </a>
          <button
            onClick={openCart}
            aria-label="Open bag"
            className="relative rounded-full border border-line bg-card p-2.5 transition hover:border-indigo-glow"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M6 8h12l-1 12H7L6 8Z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            {count > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-amber-thread text-[0.65rem] font-semibold text-obsidian">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
