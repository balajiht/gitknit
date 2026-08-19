import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GitKnit — Heritage Cashmere & Fine Woolens | Commit to Warmth',
  description:
    'GitKnit reimagines version control as bespoke knitwear. 15.8-micron Grade-A cashmere, seamless WholeGarment construction, and a lifetime stitch-revert guarantee. Commit to warmth.',
  openGraph: {
    title: 'GitKnit — Commit to Warmth',
    description: 'Bespoke cashmere knitwear for people who live in the terminal.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;0,800;0,900;1,600&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body bg-obsidian text-wool-50 antialiased">{children}</body>
    </html>
  );
}
