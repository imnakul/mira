# Mira

![Mira: the home page in dark mode and a component page in light mode](.github/cover.png)

Thoughtful interface components, each picked for a reason, many backed by research on why they
work. Free and open source, built with React and Tailwind CSS: glass trays, bento grids, hero
sections, accordions, tabs, marquees and motion. Live at
[mira.nakulsrivastava.com](https://mira.nakulsrivastava.com).

Every component has its own page (`/components/<name>`), with:

- **two names:** what designers call it, and how people describe it in plain words
- **Visual | Code | Prompt:** see it running, read its source, or copy a ready brief that tells
  Claude Code, Codex or Cursor how to add it to another project
- **tags and a source:** who made it (our own work is marked GKK), and words to filter by
- **why it works,** where research backs it: the finding in plain words, with the link

One search box (press `/`) matches everything: both names, the description, tags, group,
source and research.

The first set came from the Hari landing page.
New components come from any project; see [AddingComponents.md](AddingComponents.md).

## Run it

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Layout

| Path | What |
|---|---|
| `src/ui/` | The kit: tokens, primitives, rebuilt app screens, motion helpers |
| `src/sections/`, `src/tiles/` | The components |
| `src/sections/gallery/entries.tsx` | The list the site shows (one entry per component) |
| `src/app/` | Routes: the index (`/`), one page per component (`/components/[slug]`), share images, sitemap, robots |
| `src/library/` | The library site: sidebar and search (`Shell`), index cards, the component page, names, research |
| `scripts/collect-sources.mjs` | Before `dev` and `build`: the Code tab data and the catalogue the server pages read |
| `DESIGN.md` | The design system |

Built with Next.js, React, Tailwind CSS v4, Motion and Lenis. MIT licensed.
