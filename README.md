# TraceBumble

**Instant, Ad-Free Printable Name Tracing & Early Learning Worksheets for Kids (Ages 3–6)**

TraceBumble is a 100% client-side static Next.js web app built for US parents, homeschoolers, and Pre-K / Kindergarten teachers. Everything renders and exports directly in the browser—zero accounts, zero popups, zero server storage, and COPPA-safe.

## Features

- **4-in-1 Worksheet Modes:**
  - **Name Tracing:** Custom first or full names, plus **Print (Manuscript)** and **Cursive** styles.
  - **Safety Info:** Practice memorizing Mom or Dad's US phone number and home street address.
  - **Sight Words:** One-click US presets (*Pre-K Dolch*, *Kindergarten*, *Days of Week*, *Color Words*) or custom word lists.
  - **ABC & 123:** Single-letter practice (`Aa`–`Ee`, `A–Z`) and number tracing (`1–10`, `11–20`).
- **US School Standards:**
  - Uses **Andika** for single-story `a` and `g` manuscript letterforms and **Dancing Script** for cursive practice (all bundled locally for offline reliability).
  - Authentic US Primary 3-Line Ruled Guides (`Ages 3–4` big lines or `Ages 5–6` standard lines).
  - Progressive rows: solid model → guided dotted trace → light dotted trace → blank solo lines, plus **All Dotted** and **Bubble Letters** modes.
- **Kid-Friendly & Ink-Saving:** Crisp black-outline coloring mascots (*Bumblebee*, *T-Rex Dino*, *Rocket*, *Unicorn*, *Dump Truck*) and 3 reward stars at the bottom.
- **Classroom / Sibling Batch Mode:** Enter comma-separated names to preview and export a single multi-page US Letter (`8.5" × 11"`) PDF packet.
- **Print & PDF Ready:** Native `Print / AirPrint` support (`@media print` with `@page { size: letter portrait; margin: 0; }`) and 300-DPI offline PDF export via `jsPDF`.

## SEO Landing Pages

- `/` — Main TraceBumble Worksheet Studio
- `/name-tracing-worksheet` — Preschool & Kindergarten Name Tracing
- `/phone-number-tracing-for-kids` — Emergency Phone Number Tracing
- `/home-address-practice-sheet` — Home Street Address Practice
- `/cursive-name-tracing-generator` — Cursive Name Tracing Generator
- `/sight-words-tracing-generator` — Pre-K Dolch & Kindergarten Sight Words

Includes `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, dynamic static `opengraph-image`, and `WebSite` / `WebApplication` / `HowTo` / `FAQPage` / `BreadcrumbList` JSON-LD structured data.

## Tech Stack

- **Framework:** Next.js 16 (App Router, `output: "export"`)
- **UI & Styling:** React 19, TypeScript, Tailwind CSS 4, Lucide Icons
- **PDF & Fonts:** `jsPDF`, `@fontsource/andika`, `@fontsource/dancing-script`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Static Production Build

```bash
npm run build
```

This generates the static site in the `out/` directory, ready to deploy to GitHub Pages, Cloudflare Pages, Vercel, or Netlify.
