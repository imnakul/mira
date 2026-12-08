# Murli UI

A library of premium interface components. Each one is shown live on the site with its
names, its code and a prompt for coding agents.

## Before adding anything

**Read `AddingComponents.md` before adding anything to Murli UI** — a component, a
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

- `src/library/` is the site itself (sidebar, sections, Visual | Code | Prompt tabs).
  Its own font is Instrument Sans (`--font-murli`, class `murli`); components never use it.
- `src/library/sources.generated.json` is written by `scripts/collect-sources.mjs` before
  `dev` and `build`. Never edit it by hand.
- Checks: `npm run check:names`, `npx tsc --noEmit`, `npm run lint`, `npm run build`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
