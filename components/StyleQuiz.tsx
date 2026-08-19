'use client';

import { useState } from 'react';

const STEPS = [
  {
    q: 'What climate does this garment need to survive?',
    key: 'climate',
    options: ['Alpine winters', 'Mild, layered seasons', 'Air-conditioned offices'],
  },
  {
    q: 'What silhouette do you commit to?',
    key: 'silhouette',
    options: ['Structured & fitted', 'Relaxed & oversized', 'Somewhere in between'],
  },
  {
    q: 'Pick a tactile preference.',
    key: 'texture',
    options: ['Dense cable-twist', 'Fine, close ribbing', 'Airy thermal waffle'],
  },
];

const RESULTS: Record<string, { name: string; reason: string }> = {
  'Alpine winters': {
    name: 'The "Initial Commit" Turtleneck',
    reason: 'Full-coverage neck and dense gauge — built for repositories that run cold.',
  },
  'Mild, layered seasons': {
    name: 'The "Seamless Merge" Cardigan',
    reason: 'Open-front layering piece that merges cleanly into any outfit branch.',
  },
  'Air-conditioned offices': {
    name: 'The "Pull Request" Silken Crew',
    reason: 'Lightweight silk-cashmere blend for climate-controlled review sessions.',
  },
};

export default function StyleQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const current = STEPS[step];
  const done = step >= STEPS.length;
  const result = done ? RESULTS[answers.climate] : null;

  function choose(value: string) {
    setAnswers((a) => ({ ...a, [current.key]: value }));
    setStep((s) => s + 1);
  }

  function reset() {
    setStep(0);
    setAnswers({});
  }

  return (
    <section id="advisor" className="mx-auto max-w-4xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="rounded-2xl border border-line card-raised p-8 sm:p-12">
        <p className="eyebrow text-center">stitch &amp; gauge advisor</p>
        <h2 className="mt-2 text-center font-display text-2xl font-bold text-wool-50 sm:text-3xl">
          Three questions to your ideal branch
        </h2>

        <div className="mx-auto mt-8 flex max-w-xs items-center justify-center gap-2">
          {STEPS.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 flex-1 rounded-full transition ${
                i < step || done ? 'bg-indigo-glow' : i === step ? 'bg-wool-100/50' : 'bg-line'
              }`}
            />
          ))}
        </div>

        {!done ? (
          <div className="mx-auto mt-10 max-w-md text-center">
            <p className="mb-6 font-display text-xl text-wool-50">{current.q}</p>
            <div className="space-y-3">
              {current.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => choose(opt)}
                  className="w-full rounded-lg border border-line bg-card px-5 py-3.5 text-sm text-wool-100 transition hover:border-indigo-glow hover:text-wool-50"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-auto mt-10 max-w-md text-center">
            <p className="eyebrow">your match</p>
            <p className="mt-2 font-display text-2xl font-bold text-wool-50">{result?.name}</p>
            <p className="mt-3 text-sm text-wool-100/65">{result?.reason}</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a
                href="#customizer"
                className="rounded-full bg-indigo-glow px-6 py-3 font-body text-sm font-semibold text-wool-50 transition hover:bg-indigo-deep"
              >
                Configure this piece
              </a>
              <button
                onClick={reset}
                className="rounded-full border border-line px-6 py-3 font-body text-sm text-wool-100/75 transition hover:border-wool-100/40"
              >
                Retake advisor
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
