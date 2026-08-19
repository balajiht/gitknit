'use client';

import { useEffect, useMemo, useState } from 'react';
import { useCart } from '@/lib/cart-context';

const COLORWAYS = [
  { name: 'Kernel Cream', hex: '#F1E9DC' },
  { name: 'Terminal Charcoal', hex: '#2B2B2E' },
  { name: 'Syntax Amber', hex: '#C98A3E' },
  { name: 'Diff Green', hex: '#5C7A5E' },
];

const GAUGES = [
  { name: 'Seamless Cable-Twist', desc: 'Dense, structured, holds shape' },
  { name: 'Milano Rib', desc: 'Fine ribbing, close to the body' },
  { name: 'Hexagonal Thermal Waffle', desc: 'Open weave, extra warmth-to-weight' },
];

const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

function useCountdown(hours: number) {
  const target = useMemo(() => Date.now() + hours * 3600 * 1000, [hours]);
  const [remaining, setRemaining] = useState(target - Date.now());

  useEffect(() => {
    const id = setInterval(() => setRemaining(Math.max(0, target - Date.now())), 1000);
    return () => clearInterval(id);
  }, [target]);

  const h = Math.floor(remaining / 3600000);
  const m = Math.floor((remaining % 3600000) / 60000);
  const s = Math.floor((remaining % 60000) / 1000);
  return { h, m, s };
}

export default function ProductCustomizer() {
  const [colorway, setColorway] = useState(COLORWAYS[0]);
  const [gauge, setGauge] = useState(GAUGES[0]);
  const [size, setSize] = useState('M');
  const [monogram, setMonogram] = useState('@balajiht');
  const { h, m, s } = useCountdown(19);
  const { addItem } = useCart();

  const price = 428;

  return (
    <section id="customizer" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">flagship build</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-wool-50 sm:text-4xl">
            The &ldquo;Initial Commit&rdquo; Turtleneck
          </h2>
        </div>
        <div className="rounded-full border border-line bg-card px-4 py-2 font-mono text-[0.72rem] text-wool-100/70">
          batch closes in{' '}
          <span className="text-amber-thread">
            {String(h).padStart(2, '0')}:{String(m).padStart(2, '0')}:{String(s).padStart(2, '0')}
          </span>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Live preview */}
        <div
          className="relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-2xl border border-line card-raised sm:min-h-[480px]"
          style={{
            background: `radial-gradient(120% 100% at 50% 0%, ${colorway.hex}22, #141414 60%)`,
          }}
        >
          <div
            className="relative flex h-56 w-56 items-center justify-center rounded-[3rem] shadow-2xl transition-colors duration-500 sm:h-72 sm:w-72"
            style={{ backgroundColor: colorway.hex }}
          >
            <div className="absolute inset-3 rounded-[2.4rem] border border-black/10" />
            <span
              className="font-mono text-sm font-medium tracking-wide"
              style={{ color: colorway.hex === '#F1E9DC' ? '#2B2B2E' : '#F1E9DC' }}
            >
              {monogram || '@handle'}
            </span>
          </div>
          <span className="absolute left-5 top-5 font-mono text-[0.65rem] uppercase tracking-widest text-wool-100/50">
            {gauge.name}
          </span>
          <span className="absolute bottom-5 right-5 font-mono text-[0.65rem] uppercase tracking-widest text-wool-100/50">
            size {size}
          </span>
        </div>

        {/* Config panel */}
        <div className="space-y-8">
          <div>
            <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-widest text-wool-100/60">
              Colorway — {colorway.name}
            </p>
            <div className="flex gap-3">
              {COLORWAYS.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setColorway(c)}
                  aria-label={c.name}
                  aria-pressed={colorway.name === c.name}
                  className={`h-10 w-10 rounded-full border-2 transition ${
                    colorway.name === c.name ? 'border-indigo-glow scale-110' : 'border-line'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          <div>
            <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-widest text-wool-100/60">
              Stitch gauge architecture
            </p>
            <div className="space-y-2">
              {GAUGES.map((g) => (
                <button
                  key={g.name}
                  onClick={() => setGauge(g)}
                  className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left transition ${
                    gauge.name === g.name
                      ? 'border-indigo-glow bg-indigo-glow/10'
                      : 'border-line bg-card hover:border-wool-100/30'
                  }`}
                >
                  <span>
                    <span className="block text-sm font-medium text-wool-50">{g.name}</span>
                    <span className="block text-xs text-wool-100/55">{g.desc}</span>
                  </span>
                  {gauge.name === g.name && <span className="text-indigo-glow">✓</span>}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-widest text-wool-100/60">
              Tailored sizing
            </p>
            <div className="flex flex-wrap gap-2">
              {SIZES.map((sz) => (
                <button
                  key={sz}
                  onClick={() => setSize(sz)}
                  aria-pressed={size === sz}
                  className={`h-11 w-11 rounded-full border font-mono text-sm transition ${
                    size === sz
                      ? 'border-indigo-glow bg-indigo-glow text-obsidian font-semibold'
                      : 'border-line text-wool-100/75 hover:border-wool-100/40'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="monogram" className="mb-3 block font-mono text-[0.7rem] uppercase tracking-widest text-wool-100/60">
              Gold-thread hem monogram
            </label>
            <input
              id="monogram"
              value={monogram}
              maxLength={14}
              onChange={(e) => setMonogram(e.target.value)}
              placeholder="@handle or initials"
              className="w-full rounded-lg border border-line bg-card px-4 py-3 font-mono text-sm text-wool-50 placeholder:text-wool-100/30 focus:border-indigo-glow"
            />
          </div>

          <div className="flex items-center justify-between border-t border-line pt-6">
            <div>
              <p className="font-display text-2xl font-bold text-wool-50">${price}</p>
              <p className="font-mono text-[0.65rem] text-wool-100/50">free shipping over $350</p>
            </div>
            <button
              onClick={() =>
                addItem({
                  id: 'initial-commit-turtleneck',
                  name: `Initial Commit Turtleneck — ${colorway.name}`,
                  colorway: colorway.name,
                  size,
                  price,
                })
              }
              className="rounded-full bg-indigo-glow px-7 py-3.5 font-body text-sm font-semibold text-wool-50 transition hover:bg-indigo-deep"
            >
              Add to bag
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
