# Adding a component to Murli UI

Read this whole file before adding anything. It applies to every component, from any
project (Hari, the Hari landing page, or anything else). Murli UI does not sync with those
projects: when you build a piece of UI worth keeping somewhere else, copy it in here, once,
following these steps.

## 1. Is it worth adding?

Add it when it is a reusable piece of interface (a control, a card, a section layout, a
motion pattern, a surface recipe) that looks finished. Don't add one-off page copy, plain
wrappers, or a copy of something already here: search the site's "Find a component" box
and `src/library/names.ts` first. If a close one exists, add your version as a variant of
it (a new entry that reuses the same file with different settings), not a second file.

## 2. Where the files go

| What | Where |
|---|---|
| Small building blocks (button, chip, tabs, popover, icon) | `src/ui/primitives/`, exported from `src/ui/index.ts` |
| Rebuilt app screens and mock data (windows, panes, phone screens) | `src/ui/mock/`, exported from `src/ui/mock/index.ts` |
| Page sections and larger pieces | `src/sections/<area>/<Name>.tsx` (one area folder per kind: `hero`, `features`, `looks`, `details`, …) |
| Small looping demos shown inside cards | `src/tiles/` |
| Demo copy and sample data | `src/data/` — never inline long copy in the component |

One component per file, named in PascalCase, with a named export (no default exports).

## 3. Register it (all of these, in the same change)

1. **Gallery entry** in `src/sections/gallery/entries.tsx`, inside the right group
   (or a new group if none fits):

   ```tsx
   {
     id: "glass-tooltip",                 // kebab-case, unique, never renamed later
     term: "Glass tooltip (frosted popover)", // the full technical description
     plain: "A small frosted label that grows out of the button you point at.", // one plain sentence: what it is and where it was used
     params: { pcards: "on" },            // optional: variant settings it needs
     dark: true,                          // optional: always show it on the dark colour
     off: true,                           // optional: retired (kept, but not recommended)
     render: () => <GlassTooltipDemo />,  // the live demo
   },
   ```

2. **Names** in `src/library/names.ts`:

   ```ts
   "glass-tooltip": {
     name: "Glass tooltip",                       // what designers and engineers call it
     aka: "The see-through label on hover",       // how someone would describe it in plain words
     from: "Hari desktop app (mono-clone)",       // the project it was first built for
     added: "2027-01-15",                         // today, YYYY-MM-DD
     tags: ["glass", "interactive"],              // 2 to 5, lowercase; reuse tags already in names.ts
     // source: left out for our own work (shows "GKK", linked to nakulsrivastava.com)
   },
   ```

   `name` is the professional term, `aka` is the layman's description, `plain` (in the
   entry) is the one-line explanation. All three show on the site; write each for its reader.

   **Tags** are what people search and filter by. Reuse an existing tag before making a new
   one (the tag row on the site lists them all). Good tags name what it is (`tabs`,
   `accordion`, `hero`), how it behaves (`motion`, `scroll`, `auto-play`, `interactive`)
   or how it looks (`glass`, `dark`, `texture`). The search also matches names, the
   description, the group, the source and research titles, so tags don't need to repeat them.

   **Source** says who made it. Leave it out for our own work: the site shows `GKK`, linked to
   nakulsrivastava.com. For anything picked from another site, set it:

   ```ts
   source: { name: "Linear", url: "https://linear.app/changelog", picked: "2027-01-15" },
   ```

   Rebuild a picked component in our tokens; don't copy another site's code, images or
   brand. Name the source even when you change it a lot.

3. **Why it works** (only when you can link a source) in `src/library/research.ts`: a fact
   from a study, a standard or a respected guideline (Nielsen Norman Group, W3C WCAG,
   Baymard, Apple or Material guidelines) that explains why this component works, in one or
   two plain sentences, with the link. The site shows it under the component with a
   "Backed by research" tag. **No link, no entry**: opinions and "most good sites do this"
   don't go here. Reuse an existing finding if one fits.

4. **Design notes** in `DESIGN.md` section 7: one row with what it's for, its props, and
   when to use or not use it.

The Code and Prompt tabs fill themselves at build time from the entry
(`scripts/collect-sources.mjs`): the files it renders are found from its imports. If a
demo helper wraps the component, define the helper in `entries.tsx` so the Code tab shows it.

## 4. How it must be built

- **Tokens only.** Colours, radii, type sizes, shadows and easing come from
  `src/ui/tokens.css` (`bg-pearl`, `text-ink-2`, `rounded-tile`, `shadow-tile`,
  `ease-out`). No raw hex/rgb/hsl, `rounded-[…]`, `text-[…px]` or `duration-[…]` in
  `src/sections` or `src/tiles`. Missing a token? Add it to `tokens.css` and DESIGN.md first.
- **Fonts:** components use the page font (`--font-page`) and `font-ui` / `font-code`
  for app UI and code. Murli UI's own font (`--font-murli`) is only for the library's
  chrome; never use it inside a component.
- **Light and dark.** It must read well on both (`html[data-page="dark"]`). Check both.
- **Motion:** animate `transform` and `opacity` only (never width, height, top, left).
  Use the easings in `tokens.css` / `src/ui/motion.ts`. Respect `prefers-reduced-motion`
  (a still frame, nothing sliding). Loops run only while on screen (`useInViewLoop`), and a
  loop longer than 5 seconds gets a `PauseButton`.
- **Look:** calm surfaces, soft ink text (not pure black), hairlines or faint rings instead
  of hard borders, light from above on raised surfaces. See DESIGN.md "What reads as premium".
- **Accessibility:** real buttons and links, visible focus, labels on icon-only buttons,
  roles on tabs and switches, text contrast at least 4.5:1.
- **Self-contained:** no imports from `src/app` or `src/library`. Imports come from `@/ui`,
  `@/ui/mock`, `@/data`, sibling files, or npm packages already in `package.json`.
  A new npm package needs a one-line reason in the commit message.
- **Responsive:** works from 375px to 1600px wide with no sideways scroll.
- **Plain copy:** sentence case, no all-caps labels, no `→` arrows in text.

## 5. Retiring and removing

Nothing is deleted on the spot. To retire a component, set `off: true` on its entry and add
", retired" to its `term`. It stays on the site with a "Retired" chip until it is reviewed.
Only remove it (entry, names, file) after that review, in its own commit.

## 6. Checks before you commit

```bash
npm run check:names   # every entry has names, no leftovers
npx tsc --noEmit
npm run lint
npm run build         # also regenerates the Code tab sources
```

Then open the site (`npm run dev`), find the new component in the sidebar (it opens its own
page, `/components/<name>`), and check:
Visual in light and dark, the Code tab lists the right files, the Prompt tab reads
correctly, and at 375px wide nothing overflows.

Grep that should print nothing:

```bash
grep -rnE "#[0-9a-fA-F]{6}|rounded-\[|duration-\[|text-\[[0-9]" src/sections src/tiles
```

## 7. Commit

One component (or one small family) per commit:

```
feat(components): add Glass tooltip (from mono-clone)
```

Retiring: `chore(components): retire Kicker heading`. Removing after review:
`chore(components): remove Kicker heading`.

## 8. Picked from other sites (planned)

A browser extension is planned for picking components from any site: it records the look and
the motion, and an AI writes the names, tags, description and source. Until it exists, add a
picked component by hand with the same fields as above, `source` filled in.
