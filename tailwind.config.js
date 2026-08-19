/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#0A0A0A',
        card: '#141414',
        cardhi: '#1B1B1B',
        line: '#26262A',
        wool: {
          50: '#FBF8F3',
          100: '#F1E9DC',
          200: '#E4D3B8',
        },
        indigo: {
          glow: '#6E6BF4',
          deep: '#4A46C4',
        },
        amber: {
          thread: '#D9A24B',
        },
        moss: '#5C7A5E',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      backgroundImage: {
        'knit-grain': "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.035) 1px, transparent 0)",
      },
      boxShadow: {
        card: '0 1px 0 0 rgba(255,255,255,0.04) inset, 0 12px 40px -12px rgba(0,0,0,0.6)',
      },
    },
  },
  plugins: [],
};
