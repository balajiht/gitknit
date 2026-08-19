export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden knit-texture pb-20 pt-14 sm:pb-28 sm:pt-20">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-indigo-glow/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-7 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-moss" />
            <span className="commit-chip">release v4.2.0 · 250 units in this batch</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3.5 py-1.5">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="#D9A24B"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.7 7-6.3-3.9L5.7 21l1.7-7-5.4-4.7 7.1-.6L12 2z"/></svg>
            <span className="font-mono text-[0.72rem] text-wool-100/80">4.98 / 5.0 · 2,140 commits reviewed</span>
          </span>
        </div>

        <h1 className="max-w-3xl text-balance font-display text-[2.7rem] font-bold leading-[1.06] tracking-tight text-wool-50 sm:text-6xl lg:text-[4.4rem]">
          Commit to <span className="italic text-indigo-glow">uncompromising</span> warmth.
        </h1>

        <p className="mt-6 max-w-xl text-balance text-[1.05rem] leading-relaxed text-wool-100/75 sm:text-lg">
          GitKnit is a version-controlled cashmere atelier. Every garment is built branch by branch,
          knit in one continuous loop, and shipped with a lifetime stitch-revert guarantee. No seams
          to merge. No conflicts on your skin.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href="#customizer"
            className="rounded-full bg-wool-50 px-7 py-3.5 font-body text-sm font-semibold text-obsidian transition hover:bg-indigo-glow hover:text-wool-50"
          >
            Configure your commit &rarr;
          </a>
          <a
            href="#repository"
            className="rounded-full border border-line px-7 py-3.5 font-body text-sm font-semibold text-wool-100 transition hover:border-wool-50"
          >
            Browse the repository
          </a>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4">
          {[
            ['15.8µ', 'Grade-A Mongolian cashmere'],
            ['0', 'Seams to chafe or merge'],
            ['3D', 'WholeGarment loop construction'],
            ['∞', 'Lifetime stitch-revert warranty'],
          ].map(([stat, label]) => (
            <div key={label}>
              <dt className="font-display text-2xl font-bold text-wool-50 sm:text-3xl">{stat}</dt>
              <dd className="mt-1 font-mono text-[0.68rem] uppercase tracking-wide text-wool-100/55">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
