# PropScale Astro Starter

A plain Astro project containing only the shared header and footer, reproduced from the supplied PropScale homepage PDF. Both original logo variations are extracted from the reference. No React, Tailwind or backend is required.

## Run locally

Install Node.js 20 or newer, open this folder in VS Code, and run:

```sh
npm install
npm run dev
```

Open http://localhost:4321.

## Build

```sh
npm run build
npm run preview
```

Deploy the generated `dist` folder to Netlify or another static host.

## Structure

- `src/components/Header.astro`: sticky header, responsive navigation and services dropdown
- `src/components/Footer.astro`: CTA, four link columns and brand column, legal links and wordmark
- `src/layouts/BaseLayout.astro`: shared header and footer for future pages
- `src/pages/index.astro`: intentional empty content area
- `src/data/navigation.ts`: editable nav and social destinations
- `src/styles/global.css`: brand design tokens, Manrope and DM Sans fonts
- `public/images/`: reference logo assets and favicon

## Before publishing

Navigation links use planned route paths; only the homepage is implemented. Add pages for these routes before publishing. Contact details and social profile URLs are intentionally placeholders; replace them with actual details. Google Fonts are loaded from Google at runtime; system sans-serif fonts are used if unavailable.
