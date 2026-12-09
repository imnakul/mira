# Mira

A library of premium interface components. Each one is shown live on the site with its
names, its code and a prompt for coding agents.

## Before adding anything

**Read `AddingComponents.md` before adding anything to Mira** — a component, a
variant, a token or a demo. It lists where files go, the fields every component needs
(`id`, `term`, `plain`, `name`, `aka`, `from`, `added`), the build rules and the checks.

## Design system: reuse, don't restyle

- `DESIGN.md` is the design system. Read it before building or changing any UI.
- `src/ui/` is the component kit. Sections (`src/sections`) and tile demos (`src/tiles`)
  import UI from `@/ui`, rebuilt app screens from `@/ui/mock` and hooks from `@/ui/motion`.
- No raw hex/rgb/hsl colours, one-off radii (`rounded-[…]`), font sizes (`text-[…px]`) or
  durations (`duration-[…]`) in `src/sections` or `src/tiles`. Use the tokens in
  `src/ui/tokens.css`. `src/ui/mock` may use the app's own pixel sizes.
- Animate transform and opacity only; loops run in view only and loops over 5s get a
  `PauseButton`; respect reduced motion.
- Nothing is deleted when retired: set `off: true` on the entry; removal happens after review.

## The library site

- `src/library/` is the site itself: `Shell` (sidebar with search and tag
  filters, phone top bar with a Components drawer), `Index` (the home page: a short note about Mira on the
  logo-coloured Grainient background, `src/ui/backgrounds/Grainient.tsx`, used only there), `ComponentPage` + `ComponentSection` (one component per page, Visual | Code |
  Prompt tabs). Each component lives at `/components/<slug>`; the slug comes from its name in
  `names.ts`, so renaming a component changes its URL.
- SEO: titles, descriptions, JSON-LD and share images (`opengraph-image.tsx`) are built from
  `src/library/catalog.ts`; the site address and keywords live in `src/library/site.ts`.
  Retired components are `noindex` and left out of the sitemap.
  Brand: the logo is `public/brand/mira-logo.png` (source `mira-logo-source.png`); favicon `src/app/icon.png`,
  `apple-icon.png`, manifest icons `public/brand/mira-192.png` / `mira-512.png`. Dark mode is a soft dark
  grey (`--color-pearl: #1d2024`), never near-black.
  Its own fonts (class `mira`): Geist for text, labels and buttons; Instrument Sans (`--font-mira`, class
  `mira-head`) for headings and their subheading line; Geist Mono in capitals for group titles (`mira-group`).
  Components never use these classes.
- `src/library/sources.generated.json` and `catalog.generated.json` are written by `scripts/collect-sources.mjs` before
  `dev` and `build`. Never edit it by hand.
- `NEXT_PUBLIC_MIRA_ONLY` (comma list of group ids, e.g. `premium`) shows only those groups everywhere: sidebar,
  home, pages (others 404), sitemap and share images. Unset shows all. Filtered in `catalog.ts`; restart `next dev` after changing it.
- Checks: `npm run check:names`, `npx tsc --noEmit`, `npm run lint`, `npm run build`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
