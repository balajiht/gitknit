const PANELS = [
  { title: 'Terminal Charcoal', hex: '#2B2B2E', note: 'Studio review, 6:40am' },
  { title: 'Kernel Cream', hex: '#F1E9DC', note: 'Alpine branch, 4,100m' },
  { title: 'Syntax Amber', hex: '#C98A3E', note: 'Office deploy, Friday' },
];

export default function Lookbook() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <p className="eyebrow">the editorial</p>
      <h2 className="mt-2 max-w-lg font-display text-3xl font-bold text-wool-50 sm:text-4xl">
        Every colorway, in the field
      </h2>

      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {PANELS.map((p) => (
          <div
            key={p.title}
            className="group relative flex h-80 flex-col justify-end overflow-hidden rounded-2xl border border-line p-6 sm:h-96"
            style={{
              background: `linear-gradient(165deg, ${p.hex}, #0A0A0A 85%)`,
            }}
          >
            <span className="absolute right-5 top-5 h-3 w-3 rounded-full border-2 border-wool-50/70 bg-obsidian/40 transition group-hover:scale-125" />
            <p className="font-mono text-[0.65rem] uppercase tracking-widest text-wool-50/70">{p.note}</p>
            <p className="mt-1 font-display text-xl font-semibold text-wool-50">{p.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
