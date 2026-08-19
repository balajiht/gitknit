'use client';

import { useState } from 'react';
import { useCart } from '@/lib/cart-context';

const CATEGORIES = ['All branches', 'Turtlenecks', 'Cardigans', 'Crewnecks', 'Accessories'];

const PRODUCTS = [
  {
    id: 'seamless-merge-cardigan',
    name: 'The "Seamless Merge" Cardigan',
    category: 'Cardigans',
    price: 512,
    stock: 14,
    colors: ['#F1E9DC', '#2B2B2E', '#C98A3E'],
    blurb: 'Open-front, horn buttons, WholeGarment shoulder — nothing to unravel at the seam.',
  },
  {
    id: 'pull-request-crew',
    name: 'The "Pull Request" Silken Crew',
    category: 'Crewnecks',
    price: 349,
    stock: 27,
    colors: ['#F1E9DC', '#5C7A5E', '#2B2B2E'],
    blurb: 'A lightweight review layer. Silk-cashmere blend, ready to approve on first wear.',
  },
  {
    id: 'git-stash-set',
    name: 'The "Git Stash" Beanie & Wrap',
    category: 'Accessories',
    price: 189,
    stock: 41,
    colors: ['#C98A3E', '#2B2B2E'],
    blurb: 'Two pieces you can stash in a bag and pop back on between climates.',
  },
  {
    id: 'initial-commit-turtleneck',
    name: 'The "Initial Commit" Turtleneck',
    category: 'Turtlenecks',
    price: 428,
    stock: 9,
    colors: ['#F1E9DC', '#2B2B2E', '#C98A3E', '#5C7A5E'],
    blurb: 'Where every wardrobe repository begins. Fully configurable above.',
  },
];

export default function ProductCatalog() {
  const [active, setActive] = useState('All branches');
  const { addItem } = useCart();

  const filtered =
    active === 'All branches' ? PRODUCTS : PRODUCTS.filter((p) => p.category === active);

  return (
    <section id="repository" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <p className="eyebrow">the repository</p>
      <h2 className="mt-2 max-w-lg font-display text-3xl font-bold text-wool-50 sm:text-4xl">
        Wardrobe branches
      </h2>
      <p className="mt-3 max-w-md text-sm text-wool-100/65">
        Four core branches. Merge as many as you like — every piece is cut from the same repository of cashmere.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`rounded-full border px-4 py-2 font-mono text-[0.7rem] uppercase tracking-wide transition ${
              active === c
                ? 'border-indigo-glow bg-indigo-glow/15 text-wool-50'
                : 'border-line text-wool-100/60 hover:border-wool-100/40'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {filtered.map((p) => (
          <div key={p.id} className="group rounded-2xl border border-line card-raised p-6 transition hover:border-wool-100/30">
            <div className="mb-5 flex h-40 items-center justify-center rounded-xl bg-obsidian/60">
              <div className="flex gap-2">
                {p.colors.map((c) => (
                  <span key={c} className="h-14 w-10 rounded-md border border-black/20" style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>

            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-lg font-semibold text-wool-50">{p.name}</h3>
              <span className="whitespace-nowrap font-mono text-sm text-amber-thread">${p.price}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-wool-100/65">{p.blurb}</p>

            <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
              <span className="font-mono text-[0.68rem] text-wool-100/45">
                {p.stock} units left in v4.2.0
              </span>
              <button
                onClick={() =>
                  addItem({
                    id: p.id,
                    name: p.name,
                    colorway: 'Default',
                    size: 'M',
                    price: p.price,
                  })
                }
                className="rounded-full border border-line px-4 py-2 font-mono text-[0.68rem] uppercase tracking-wide text-wool-100 transition group-hover:border-indigo-glow group-hover:text-wool-50"
              >
                + Add to bag
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
