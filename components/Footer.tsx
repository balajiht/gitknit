export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 text-center sm:px-8 sm:py-24">
        <p className="eyebrow">ready when you are</p>
        <h2 className="mx-auto mt-3 max-w-xl text-balance font-display text-3xl font-bold text-wool-50 sm:text-4xl">
          Push your first commit to a warmer wardrobe.
        </h2>
        <a
          href="#customizer"
          className="mt-8 inline-block rounded-full bg-indigo-glow px-8 py-4 font-body text-sm font-semibold text-wool-50 transition hover:bg-indigo-deep"
        >
          Configure your commit →
        </a>
      </div>

      <div className="border-t border-line px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <span className="font-display text-sm font-semibold text-wool-100/70">GitKnit</span>
          <span className="font-mono text-[0.65rem] text-wool-100/40">
            © {new Date().getFullYear()} GitKnit Atelier. Commit to warmth.
          </span>
          <span className="font-mono text-[0.65rem] text-wool-100/40">Made for the terminal-native.</span>
        </div>
      </div>
    </footer>
  );
}
