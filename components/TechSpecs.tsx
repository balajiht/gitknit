const ROWS = [
  ['Construction', 'Cut & sewn, 4 seams', '3D WholeGarment, 0 seams'],
  ['Fiber micron', '19–21µ, mixed grade', '15.8µ Grade-A Mongolian'],
  ['Seam strength', 'Fails at ~8kg stress', 'No seam to fail'],
  ['Pilling resistance', 'Visible pilling in 6 washes', 'Pill-resistant past 60 washes'],
  ['Provenance', 'Unlabeled supply chain', 'Open-source NFC hem tag'],
  ['Warranty', '30-day return window', 'Lifetime stitch-revert'],
];

export default function TechSpecs() {
  return (
    <section id="construction" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <p className="eyebrow">under the hood</p>
      <h2 className="mt-2 max-w-lg font-display text-3xl font-bold text-wool-50 sm:text-4xl">
        Fast fashion vs. GitKnit construction
      </h2>

      <div className="mt-10 overflow-x-auto rounded-2xl border border-line card-raised">
        <table className="w-full min-w-[560px] border-collapse text-left">
          <thead>
            <tr className="border-b border-line">
              <th className="px-6 py-4 font-mono text-[0.68rem] uppercase tracking-wide text-wool-100/50">
                Spec
              </th>
              <th className="px-6 py-4 font-mono text-[0.68rem] uppercase tracking-wide text-wool-100/50">
                Fast fashion
              </th>
              <th className="px-6 py-4 font-mono text-[0.68rem] uppercase tracking-wide text-indigo-glow">
                GitKnit
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([spec, before, after], i) => (
              <tr key={spec} className={i !== ROWS.length - 1 ? 'border-b border-line/70' : ''}>
                <td className="px-6 py-4 text-sm font-medium text-wool-50">{spec}</td>
                <td className="px-6 py-4 text-sm text-wool-100/50">
                  <span className="mr-2 font-mono text-moss/0">−</span>
                  {before}
                </td>
                <td className="px-6 py-4 text-sm text-wool-50">
                  <span className="mr-2 font-mono text-amber-thread">+</span>
                  {after}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
