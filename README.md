# GitKnit — Commit to Warmth

A single-page Next.js 14 (App Router) storefront that reimagines **GitHub** as a bespoke
cashmere and fine-woolens atelier. Version control becomes garment construction: seamless
"WholeGarment" knitting, "stitch-revert" warranties, hem tags as provenance commits, and
customer reviews formatted as commit logs.

## Stack
- Next.js 14 (App Router), static export (`output: 'export'`)
- TypeScript
- Tailwind CSS (custom obsidian / indigo / thread-amber palette)
- No external UI kit — every component is hand-built
- Fonts: Playfair Display (display), JetBrains Mono (technical/commit chrome), Plus Jakarta Sans (body)

## Local development
```bash
npm install
npm run dev
```
Visit http://localhost:3000

## Production build (static export)
```bash
npm run build
```
This outputs a fully static site to the `out/` folder — no Node server required at runtime.

## Deploy to Netlify

**Option A — Netlify CLI**
```bash
npm install -g netlify-cli
npm run build
netlify deploy --dir=out --prod
```

**Option B — Git-connected site**
1. Push this project to a GitHub repo.
2. In Netlify: **Add new site → Import an existing project** → pick the repo.
3. Build settings (already set in `netlify.toml`):
   - Build command: `npm run build`
   - Publish directory: `out`
4. Deploy. Netlify will run the build and publish the static export automatically.

**Option C — Manual drag-and-drop**
1. Run `npm run build` locally.
2. Drag the generated `out/` folder onto https://app.netlify.com/drop

## Project structure
```
app/
  layout.tsx        — root layout, font loading, metadata
  page.tsx           — assembles all landing page sections
  globals.css         — design tokens, signature "seam-diff" divider styles
components/
  Header.tsx           — sticky nav + bag icon with live count
  Hero.tsx             — headline, batch/rating pills, stat strip
  SeamDivider.tsx       — signature stitched "diff line" section divider
  ProductCustomizer.tsx  — live configurator (color, gauge, size, monogram) + countdown
  ProductCatalog.tsx      — filterable 4-item "wardrobe branches" grid
  TechSpecs.tsx             — fast-fashion vs. GitKnit comparison table
  StyleQuiz.tsx              — 3-step fit advisor with a recommended result
  Lookbook.tsx                — editorial color panels
  Reviews.tsx                  — customer reviews as commit logs
  CartDrawer.tsx                 — slide-out bag, free-shipping meter, coupon codes
  Footer.tsx                      — closing CTA + footer
lib/
  cart-context.tsx                — shared cart state (React Context)
```

## Notes
- Coupon codes in the cart drawer: `GITPULL20` (20% off), `FIRSTCOMMIT` (10% off) — client-side demo only, no real payment processing.
- All imagery is generated in CSS (gradients/color-fields) rather than stock photos, to keep the build dependency-free and fast.
