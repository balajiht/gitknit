const REVIEWS = [
  {
    hash: '8f2a1b4',
    author: 'r.iyer',
    rating: 5,
    body: 'Wore the turtleneck through a Bangalore-to-Manali drive. Zero itch, zero seam rub. Merged into my daily rotation immediately.',
    helpful: 128,
  },
  {
    hash: 'c19e7d0',
    author: 'devika.k',
    rating: 5,
    body: 'The monogram hem is genuinely gorgeous in person. Feels like a piece I will still be wearing in ten years.',
    helpful: 94,
  },
  {
    hash: '3aa441f',
    author: 'karthik_b',
    rating: 4,
    body: 'Cardigan runs slightly relaxed even in "structured" gauge — sized down and it fits perfectly now.',
    helpful: 61,
  },
];

export default function Reviews() {
  return (
    <section id="commits" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <p className="eyebrow">customer commits</p>
      <h2 className="mt-2 max-w-lg font-display text-3xl font-bold text-wool-50 sm:text-4xl">
        2,140 commits reviewed
      </h2>

      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {REVIEWS.map((r) => (
          <div key={r.hash} className="rounded-2xl border border-line card-raised p-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="commit-chip">commit {r.hash}</span>
              <span className="text-amber-thread">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
            </div>
            <p className="text-sm leading-relaxed text-wool-100/80">&ldquo;{r.body}&rdquo;</p>
            <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
              <span className="font-mono text-[0.68rem] text-wool-100/45">@{r.author}</span>
              <span className="font-mono text-[0.65rem] text-wool-100/40">{r.helpful} found this helpful</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
