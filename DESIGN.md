# Mira: design system

This file is the source of truth for how the components look and move. `src/ui/` is the
kit that carries it out; every component in `src/sections` and `src/tiles` is built from it.
The library site's own chrome (`src/library`) uses the same tokens with its own font roles:
Geist for text, Instrument Sans (`--font-mira`) for headings, Geist Mono capitals for group titles. Adding a component: read `AddingComponents.md`.

The system started as the Hari landing page's, so some examples below name Hari's sections.

## 1. Principles

1. **The product is the only loud thing.** The page is calm pearl with ink type. Colour,
   glass and motion live inside the dark stages, where Hari is shown as it really is: dark
   glass over a vivid wallpaper.
2. **Show, don't list.** Every tile is a working piece of Hari with a caption: **Title.** one
   plain line. No feature bullet lists.
3. **One orchestrated moment per screen.** The hero plays one story. Tiles animate only while
   they're in view, and only one stage per screen plays at once.
4. **Plain words.** Sentence case, short lines, no jargon a new user wouldn't know.
5. **Built from Hari itself.** Signature visuals (the sidebar rail, the
   composer, status rings, whiteboard notes) come from the app, not from stock decoration.

## 2. Colour

All colours are tokens in `src/ui/tokens.css` (`@theme inline`), used as Tailwind classes
(`bg-pearl`, `text-ink-2`, `ring-hairline`). Sections and tiles never use raw hex, rgb or hsl.

| Token | Value | Role |
|---|---|---|
| `pearl` / `pearl-2` / `pearl-3` | #f5f6f7 / #fbfbfc / #eceef1 | Page canvas, raised light surface, pressed light surface |
| `ink` / `ink-2` / `ink-3` | #1a1c21 / #5f646d / #8a8f98 | Text on light: primary, secondary, tertiary |
| `hairline` | #e2e4e8 | Borders and dividers on light |
| `lift` | #ffffff (dark page: #20252e) | Small raised parts inside a well (cards, chips and devices in the feature visuals). Use it instead of `paper`, which matches the well on the dark page |
| `stage` / `stage-2` / `stage-3` | #0d0f12 / #15181d / #1d2128 | Dark stage and surfaces inside it |
| `ph-*` (base, card, raise, stroke, ink, accent, frame) | see tokens.css | The Android app only: always dark, never flips with the page |
| `stage-ink` / `-2` / `-3` | #e9ebee / #a3a9b3 / #6f7580 | Text on dark |
| `glass` / `glass-deep` | rgb(20 18 24 / .62) / rgb(12 14 18 / .7) | Hari's glass panes inside stages |
| `peacock` | #0e6e72 | Accent on light (links, primary button glass) |
| `peacock-glow` | #3bb3ac | Accent on dark; the app's "working" ring |
| `peacock-blue` / `peacock-green` | #2f7fd6 / #3a9d5d | Only for the sheen shift |
| `working` / `needs` / `done` / `idle` / `danger` | | Agent status ring states, as in the app |
| `tint-*` (teal, blue, purple, amber, rose, coral, green, slate) | hsl | Hari's folder and group colours: card tints, tags |
| `wall-*` (plum, wine, night, teal) | | Wallpaper stops for `.hari-wall-*` |

**Contrast pairs (WCAG AA, 4.5:1 for body text):** ink, ink-2 on pearl · stage-ink, stage-ink-2
on stage · stage-ink on glass over any wallpaper. `ink-3` and `stage-ink-3` are for
labels of 12px and up that repeat nearby information, never for the only copy of a fact.

**Sheen:** `.hari-sheen`, `.hari-sheen-text` and `.hari-sheen-ring` shift peacock → blue →
green with scroll (`--sheen-shift`). Used only on the emblem, the working ring and the primary
button edge. Still with reduced motion.

## 3. Type

| Family | Token | Use |
|---|---|---|
| Hanken Grotesk or Geist (panel switch) | `font-page` | All page text |
| Geist | `font-ui`, `font-app` | Rebuilt Hari UI and the harness, always (one premium face on every OS; the system font was Segoe UI on Windows) |
| Geist Mono | `font-code` | Terminal, code, prompts, times |
| Shantell Sans | `font-note` | Whiteboard notes only (the Whiteboard's own font) |

| Step | Size | Leading | Tracking | Use |
|---|---|---|---|---|
| `text-display` | clamp(2.6rem → 5.4rem) | 1.02 | −0.035em | One per page: the h1 |
| `text-display-sm` | clamp(2.5rem → 4.25rem) | 1.04 | −0.033em | The h1, about 66px at 1366 (the 86px `text-display` hero is kept in the gallery). The closing band uses `title` (54px) |
| `text-title` | clamp(2rem → 3.4rem) | 1.06 | −0.03em | Section titles |
| `text-heading` | clamp(1.35rem → 1.7rem) | 1.2 | −0.02em | Chapter subheads, stats |
| `text-lead` | clamp(1.05rem → 1.22rem) | 1.55 | 0 | Hero and section subs |
| `text-body` | 1rem | 1.55 | 0 | Paragraphs, max 68ch |
| `text-small` | 0.875rem | 1.5 | 0 | Captions, footers |
| `text-micro` | 0.75rem | 1.4 | 0 | Versions, fine print |
| `text-ui` / `-sm` / `-xs` | 0.78 / 0.68 / 0.6rem | | | Rebuilt Hari UI inside a ScaleFrame |

Use `Heading` and `Text` instead of setting sizes by hand. Display weight 600, body 400/500.

## 4. Space and layout

- `Container` (`.hari-container`): max 1240px, 20px gutters (32px from md).
- `Section` (`.hari-section`): 96px vertical rhythm on mobile, 160px from md.
- Chapter: a title column (4/12 on wide screens), then the stage (12/12), then the bento
  (12 columns, tiles span 4, 6, 8 or 12).
- Hero: centred headline above a full-width stage.

## 5. Surfaces and radii

**Shape rule:** soft rectangles, never pills. Three sizes do almost everything: 8px for
small things, 12px for controls, 20px for cards. Circles only for status dots, avatars and
on/off switches. Skeleton text lines in mock UI use `rounded-xs`.

| Token | Value | Use |
|---|---|---|
| `rounded-chip` | 8px | Tags, chips, tab items, nav links, pause buttons, small badges |
| `rounded-inner` | 12px | Buttons, tab bars, icon buttons, inputs, panes inside a demo |
| `rounded-tile` | 20px | Cards, feature demos, tiles, the navbar (`rounded-chrome` is an alias) |
| `rounded-stage` | 28px | The hero stage with no bezel (Hero frame: Plain, gallery only) |
| `rounded-key` | 6px | Keycaps, check marks, counts inside a chip |
| `rounded-full` | | Status dots, avatars, switches. Never a button, tag or tab |

| Surface | Class | Notes |
|---|---|---|
| Canvas | `.hari-canvas` | Pearl |
| Tile | `.hari-tile` | Pearl-2 with `shadow-tile` |
| Stage | `.hari-stage` / `Stage` | Dark, `shadow-stage`, optional wallpaper |
| Glass | `.hari-glass` (+ `.hari-glass-blur`) | Inside stages only. At most 3 blurred elements on screen, plus the two `.hari-hx-pane`s of each harness window |
| Chrome | `.hari-chrome` | Frosted bar for the navbar: light pane on light, smoked pane in dark. The navbar floats at 960px wide and 56px tall (narrower than the 1240px content, so it never reaches the laptop edges) |
| Scrollbar | `scrollbar-color` on `html` | Normal width, tinted to the page: a soft ink thumb (`--scroll-thumb`) on a track in the page colour, light and dark |
| Hero bezel | `.hari-bezel` + `.hari-bezel-inner` | The harness hero (Hero frame: Frosted, default): a 6px frosted glass rim with a lit white edge around the app window, a hairline on the window inside it. Outer corner = `--radius-tile` (20px, like the cards), window corner 14px (concentric). Never on cards |
| Hero band | `.hari-hero` | Dark only: the paper sections' lit band (peacock glow from the top) behind the hero. Light keeps the plain canvas |
| Answer text | `.hari-answer` | The second half of a two-tone headline: grey (ink-3) in light and dark, like the section intros |
| One-tone logo | `.hari-mono-mark` | Flattens a logo to black (light) or white (dark); colour returns on hover of the `.group` |
| Harness pane | `.hari-hx-pane` (+ `.hari-hx-side`) | Frosted pane inside a harness window: blurs the wallpaper behind the sidebar, rail and main card so text stays readable over bright art. Two per window; cards on the main pane need no blur of their own. In dark, `ring-hx-stroke` gets a lit top edge |
| Light button, dark | `.hari-btn-light` in dark | Soft silver frosted glass with a lit top edge; the hover shine sweeps across in normal blend (multiply in light) |
| Tray | `.hari-tray` / `.hari-tray-tile` | The dark bento tray (`bento=tray`) |

Shadows: `shadow-tile`, `shadow-stage`, `shadow-float`, `shadow-sticker`. Nothing else.

**What reads as premium** (reference: gallery, Premium reference, the `.hari-liquid` tray). Check new surfaces against it:

1. **No pure black.** Text is ink `#1a1c21` (a cool near-black), secondary text ink-3, and logos ink at 45% opacity. Contrast still passes for text.
2. **One tone for a set.** Mixed brand logos are flattened to one muted silhouette (`.hari-mono-mark`); colour only on hover.
3. **Light from above.** A white 1px inner rim at the top, a faint dark 1px inner line at the bottom, and a gradient from white to a cool grey: the surface looks lit, not filled.
4. **A ring, not a border.** The edge is a 7% ink ring drawn as a shadow, so it never looks like a drawn line.
5. **A shadow that sits under, not around.** One soft shadow with negative spread (`0 10px 24px -12px`), so the object rests on the page instead of glowing.
6. **Quiet structure.** A hairline divider, a small two-line grey label, edge fades on anything that moves, and tight tracking (−0.02em) on names.

Settled 2026-12-08 (backup tag `backup/premium-toggles-2026-12-08`): cards and the FAQ are lit sheets (`pcards`), the tab track sinks in (`ptabs`), and the rebuilt Hari UI uses a cool dark grey #2a2d33 instead of the app's #141414 (`pvis`). Their "off" options are retired. Also settled the same day (backup tag `backup/settle-sections-text-lean-2026-12-08`): soft text on in light mode (`ptext`, ink #2b2e35, body #686d76); the lit band retired (`pband`); every section shown (`more=full`); Speed is Lean (swaps crossfade without blur); the wheel stays Smooth (Lenis glides each wheel step over the same distance native scrolling would move, so the visitor's own scroll speed is kept; touch and reduced motion stay native). Never change how far a wheel step moves (scroll speed): NN/g found scrolljacking hurts control and task success. In dark mode the agents band fades in and out at its edges, and the paper sections' peacock glow starts below the top edge, so sections never meet in hard lines. A scrolling row (`overflow-x-auto`) clips shadows and rings: give it vertical padding and cancel it with negative margins (the phone row uses `pt-2 pb-10 -mt-2 -mb-8`).

## 6. Motion

Presets live in `src/ui/motion.ts` (JS) and `tokens.css` (CSS). Never write a new curve
or duration inline.

- **Easing:** `--ease-out` cubic-bezier(.23,1,.32,1) for anything entering or responding;
  `--ease-in-out` (.77,0,.175,1) for on-screen moves; `--ease-drawer` (.32,.72,0,1) for
  sheets. Linear only for constant motion (marquee, progress). Never ease-in.
- **Durations:** press 160ms · hover and colour 200ms · UI enter 240–300ms · demo steps
  500–700ms · marketing loops can be longer.
- **Springs:** `SPRING.snappy` / `SPRING.soft`, bounce 0, for highlights that glide
  (sidebar, tabs, rails).
- **Crossfades:** `BLUR_SWAP` (4px blur bridge, 240ms) when one view replaces another.
- **Tab swaps:** `SLIDE_SWAP` (fade plus a 12px slide toward the new tab, 300ms ease-out) with `useSwapDirection(index, count)` for the direction; pass it as `custom` on `AnimatePresence` and the child. Used by the hero tabs and `DeskTabs`. Reduced motion: fade only.
- **Only transform and opacity** animate. Bars grow with `scaleX`, not width.
- **Press:** `.hari-press` scales to 0.97 on `:active`.
- **In view only:** loops use `useInViewLoop(ref)`, which also pauses on a hidden tab.
  `useStepper` and `useTypewriter` take its `playing`.
- **Smooth scroll (Lenis) on desktop only:** `SmoothProviders` uses native scrolling on touch screens
  (`pointer: coarse`) and with reduced motion; the phone's own momentum scroll feels faster.
- **Off-screen sections pause:** `SmoothProviders` marks each `section` that is off screen with
  `data-offscreen`, which pauses every CSS loop inside it (spinners, pulses, harness parts).
- **Spin whole elements, not SVG parts:** rotating a `<circle>` repaints it every frame; the
  `StatusRing` arc spins on its own `<svg>`, which the GPU rotates (composited).
- **Pause:** every loop longer than 5s shows a `PauseButton` (WCAG 2.2.2).
- **Reduced motion:** `MotionConfig reducedMotion="user"` plus `useReduced()`. Loops show a
  meaningful still frame, stickers and props sit still, notes show their arrows drawn.

## 7. Components

Import UI from `@/ui`, the rebuilt app from `@/ui/mock`, hooks from `@/ui/motion`.

### Primitives (`src/ui/primitives`)

| Component | For | Key props | Don't |
|---|---|---|---|
| `Button` | Every button and button-like link | `href`, `external`, `variant` primary/secondary/ghost/glass, `size` md/lg, `icon`, `trailingIcon`, `download` | Style a raw `<a>` as a button. Primary is peacock glass (`.hari-liquid-peacock`); light surfaces that sit on the canvas use `.hari-liquid`, never black (on the dark page `.hari-liquid` turns to smoked glass so light text stays readable; buttons and tab pills keep their own frosted override). Primary, secondary and glass carry `.hari-btn`: the composer shape (corner `--radius-inner`, icon on the right in a round send button that rolls down on hover, like a download landing) and a two-band peacock sheen on hover |
| `Section`, `Container` | Page rhythm and width | `id`, `ariaLabel`, `bleed`, `flush` | Add vertical padding by hand |
| `SectionIntro` | The start of every section, centred. `variant` big (tag, 54px title, paragraph) or duo (one two-tone heading, 36px: title in ink + short grey `line`; the closing band instead uses a hero-sized `Heading size="display"` with the emblem above, so the page ends the way it starts). `INTRO_GAP[variant]` is the space below it | `tag`, `title`, `sub`, `line`, `variant`, `id`, `tone` ink/stage | Build a section heading by hand, left-align one, or mix intro styles on one page |
| `BentoPane` | One pane holding a section's cards: 8px padding and gaps, radius 28 around cards of 20 (concentric) | `className` (grid columns) | Put cards straight on the page without the pane, or change the 8px gaps |
| `BentoCard` | A card in a BentoPane: the visual (a `Spotlight` with `inset`), then icon + title + one grey line at the bottom-left. `layout` stack (visual on top) or side (text left, visual right, for wide cards) | `title`, `line`, `icon`, `tint`, `visual`, `layout` | Add bullets or a second paragraph; one card answers one thing |
| `Accordion` | Questions and answers, one open at a time. The answer grows open and fades in; opening another closes the first | `items` (id, title, body) | Use native `<details>` for lists that should animate; open several at once |
| `Heading` | All headings | `as`, `size` display/title/heading, `tone` | Use more than one `display` per page |
| `Text` | All body copy | `size` lead/body/small, `tone` | Set font sizes directly |
| `Stage` | Dark product stage; `framed` adds the hero shell (8px light rim, hairline border, concentric radius 36) | `wall` dusk/peacock/meadow/valley, the Radha Krishna walls moon-lake/rain/dusk-swing/misty-dawn/sunset, or none (hero uses moon-lake), `inset`, `ariaLabel`, `framed` | Put reading copy inside it; frame anything but the hero stage |
| `ScaleFrame` | Renders a fixed-size mock (e.g. 1280×780) scaled to fit | `width`, `height`, `max` | Use responsive classes inside the frame |
| `Tile`, `CaptionBar` | Bento tile with a caption | `tone` light/tray, `title`, `line` | Add eyebrows, arrows or hover lifts |
| `VideoSlot` | Real clip with the rebuilt view as fallback | `clip` {mp4, webm, poster}, `label` | Autoplay with sound; load before in view |
| `Chip`, `Kbd` | Small labels, keys | `tone`, `icon` | Invent one-off pills |
| `GlidingTabs` | Tabs and segmented switches | `options`, `value`, `onChange` | Hand-roll a tab highlight |
| `ExpandingCards` | The overview strips | `cards`, `value`, `onChange` | Transition width (it uses FLIP layout animation) |
| `ListPreview` | List on the left, live preview on the right | `items`, `renderPreview`, `interval`, `tall` (600px preview, for a phone) | Run without in-view pausing |
| `Marquee` | Endless logo rows inside the content width. Logos: mark + name in one muted ink tone (no tiles or boxes), ~88px apart, rows 48px apart, colour on hover | `reverse`, `duration`, `paused` | Put interactive items inside; box the logos; run it full-bleed |
| `RotatingWord` | Headline word that follows a selection | `word`, `icon` | Rotate on a timer by itself |
| `LogoCluster` | Small stacked logos | `items` | Use other brands' marks outside "Works with" |
| `ProviderMark` | An agent provider's mark | `id`, `name`, `size` | Recolour marks |
| `HariEmblem` | The peacock feather emblem | `size`, `priority` | Stretch or recolour |
| `StatusRing` | Agent state ring | `status` idle/working/needs/done, `decorative` | Use colour alone to carry meaning in copy |
| `SearchField` | A glass search box: magnifier, input, clear button; Esc clears. Filtering is the caller's | `value`, `onChange`, `label`, `placeholder` | Filter on the server or debounce by hand (use `useDeferredValue`) |
| `PauseButton` | Pause for loops over 5s | `paused`, `onToggle`, `label`, `tone` | Hide it while the loop runs |
| `ScrollRing` | Ring that fills with scroll (not used on the page now) | `size` | Put it in the navbar (it read as a loading spinner) |
| `Reveal` | Fade-up once in view | `delay`, `as` | Stagger more than 6 items |
| `Halftone` | Dot fade for card tints | `className` | |
| `Annotation` | Handwritten note + hand-drawn arrow | `arrow`, `arrowPlacement`, `tone`, `rotate` | Place over buttons or text; show below lg (it would cover content on tablets) |
| `Sticker` | Tilted app icon with a white border | `icon`, `tint`, `rotate`, `size` | Use other brands' icons |
| `BandBackdrop` | Background of the dark bands (overview and closing): drifting peacock glow with grain and dots, or the darkened wallpaper | `kind` aurora/wallpaper (temporary `free` variant) | Use it on light sections; forget `relative` on the content after it (it would sit under the glow) |
| `Prop` | Something floating at the hero edge with soft shadow and scroll depth (parallax) | `src` or children, `alt`, `depth`, `rotate` | Put one over text or buttons; show below 1400px |
| `PropCard` | A small piece of Hari in light liquid glass (icon, title, body) to float in a `Prop` | `icon`, `title`, `tint` | Add blur to it (the blur budget is for chrome) |
| `ConnectorMark` | Brand mark of a tool Hari connects to (GitHub, ClickUp, Linear) | `id`, `size` | Use for tools Hari doesn't actually connect to |
| `FlyIn` | Edge item that flies into Hari's sidebar on scroll | `distance`, `stagger` | Use outside the hero |
| `Spotlight` | One feature, one motion: a demo over a whole Radha Krishna wallpaper (`public/wallpapers/rk-*.webp`), shown as it is in a 16:9 tile, never cropped or faded. The demo sits on the side away from the figures so they stay in view. Gives its child the in-view loop state and adds a `PauseButton` | `wall` moon-lake/rain/dusk-swing/misty-dawn/sunset, `width`/`height` (demo design size, default 620×440), `label` | Crop or fade the wallpaper; cover the figures; animate anything but transform, opacity, clip-path or stroke inside it; put more than one motion in a demo |
| `FeatureTag`, `CheckList` | A tinted pill naming a feature (`.hari-tag`, tint from `--color-tint-*`); short lines with a peacock check | `tint`, `icon`; `items` | Use tints outside Hari's group colours; write checks longer than one line |
| `FeatureRow`, `FeatureCell` | A feature on paper: a row (tag, headline, checks beside the visual; alternate rows `flip`), or a cell in the dashed two-column grid (visual on a `.hari-dots` panel, title, one line) | `tag`, `tint`, `title`, `bullets`, `visual`, `flip`; `title`, `line`, `visual` | Put them on a dark band: they are for `.hari-paper` sections |
| `FocusTile` | A borderless card on the well (`.hari-well`): a picture filling the tile, caption (title in ink + grey line) at the bottom-left. Used by the temporary `cards` variant (harness/visual) in a 12-column bento of 7·5 / 5·7 / 12 | `title`, `line`, `className` (span), `wide`, `place` bottom/top (caption at the bottom-left, or on top for a phone rising from the bottom edge), `size` md/tall (`tall`: a 36–40rem portrait card, for the phone swipe row), `tone` well/dark/phone (`dark` = `.hari-ph-stage`: the dark inner stage with a soft blue and teal glow, same in light and dark page; `phone` = `.hari-ph-stage-auto`: the well on the light page, the dark stage on the dark page, used by the phone section) | Add a border, a card inside it, or an icon above the title |
| `CropView` | Zooms a 1440×900 harness view into one area, Framer-style: one window corner stays crisp, the other edges fade (`.hari-fade-br` / `.hari-fade-bl`). A parent with `data-fade="v2"` (the temporary Fade toggle, default) shortens the fades: the side fades over its last ~14%, and the bottom ends just above the caption (`--fade-end`). Optional grain over the tile: `VisualBackdrop kind="grain"` with `.hari-hx-grain` (fainter); the phone cards use the same switch. Measures its width and shows nothing until measured. Below 440px wide (phones) it zooms onto the part marked `data-hx-key="main"` (about 400 design px wide, so text stays near 11px), centred above the caption (`.hari-fade-narrow`). **motion**: `still`; `moment` plays the parts marked `data-hx-in` once in view (rise, pop, fill, draw, cursor, press; delay in `--hx-d`); `glide` drifts the camera from a wider view into the crop over 3.2s, once. **spot**: dims the window around the `data-hx-key` parts and rings them in the accent. Reduced motion: everything shown at its end state | `focus` {x, y, w} in design px, `anchor` tl/tr, `motion`, `spot`, `version` (temporary: how narrow tiles zoom; `first` = 1.4× on the focus region, `new` = centred on the `main` part). In `moment`, a mouse entering the tile plays it again: the parts glide back to their start (280ms ease-out, no snap), then replay | Crop through the middle of text; loop the motion; mark more than one or two parts as keys |
| `ScrollTop` | Back-to-top button: a round glass button (`hari-chrome`, `hari-press`) at the bottom right on every screen size. Appears after one and a half screens of scrolling, fades and rises in over 200ms, glides to the top with Lenis (instant with reduced motion). | none | Show it near the top of the page; animate anything but opacity and transform |
| `VisualBackdrop` | The floor under a feature visual in a FocusTile: `flat` (nothing), `glow` (a faint dot floor fading at the edges, plus a glow in the feature tint), `grain` (fine static film grain). Static | `kind`, `tint` | Put it behind the harness, or animate it |
| `CurvedEdge` | Curved join where the light page meets a dark band: the page lifts like a sheet (not on the page now; shown in the library as retired) | `edge` top/bottom, `depth` (default 72) | Animate it; use it between two light sections |
| `TickRail` | A day-by-day rail: one tick per day, its length = how much shipped, split into colour segments by kind of work. Hover (or focus) shows a small card; click jumps. Month names print where they change. Used by the changelog | `items` {id, label, sub, segments, group}, `active`, `onSelect`, `orientation` vertical/horizontal, `ariaLabel` | Size ticks with width or height (scale them); mix colour families inside one segment |
| `Rays` | Light falling behind the hero: `beams` (React Bits Light Rays, from the top centre) or `side` (React Bits Side Rays, from the top-right corner). Dark page only: on the light canvas it renders nothing and starts no WebGL. Loads after the page in its own chunk, 1× pixels, barely follows the cursor, holds still with reduced motion, stops off screen. Colours come from the peacock tokens. The vendored shaders keep their licence header (MIT + Commons Clause) | `kind` (the hero uses `beams`; `side` is in the gallery only), `tone` peacock/white/stock (the page uses peacock) | Show it on the light page; turn on the click pulse or cursor shadow; put it behind reading text |

### Playful details (`src/ui/playful`)

Not on the page now; each one is kept in the library, marked retired.

| Component | For | Key props | Don't |
|---|---|---|---|
| `PeacockMascot` | A small peacock that bobs (idle animation), fans its tail when clicked and falls asleep when left alone | `className` | Put more than one on a page; place it over text |
| `SendClick` | Mount once: primary buttons fly their label out like a sent message, with a small burst | none | Mount it twice |
| `FeatherCursor` | Mount once: a feather follows the mouse on fine pointers | none | Show it on touch screens or with reduced motion |

### Rebuilt Hari UI (`src/ui/mock`)

`HariWindow`, `Sidebar` (+ `HARI_VIEWS`), `AgentPane`, `Composer`, `ComposerChip`,
`WhiteboardView`, `BrowserView`, `BrowserChrome`, `ActivityView`, `TasksView`, `ChatView`,
`FocusGrid`, `ShareDesktopView`, `AppearanceView`, `PhoneFrame`, `PhoneChats`,
`Notification`, `SharePanel`, `WakeCard`. Hooks: `useReveal`, `useAppearanceCycle`.

Spotlight demos (one feature, one motion, 620×440): `AgentSwitchDemo` (the model picker grows from the chip, the highlight glides to Codex, the thread carries on), `WhiteboardDemo` (boxes and arrows draw themselves, a note lands), `BrowserDemo` (the localhost menu, the page loads, a picked button lands in the composer), `ActivityDemo` (lane bars fill from the left in a stagger, the hour note rises), `PhoneShareDemo` (a file travels from Share to the phone). Each takes `loop` from `Spotlight` and shows its last frame with reduced motion.

Many agents demos (same frame and rules, in `mock/ManyAgents.tsx`): `FocusDemo` (three chats side by side, one asks a question and the focus outline glides to it), `BoardDemo` (a card moves In progress → Needs attention → Done while the column below it closes the gap), `OrchestratorDemo` (a lead task splits into four workers whose bars fill, then a summary line), `MonoDemo` (the clock turns 8:00, the morning scan runs and its finds rise in a stagger), `InteractiveDemo` (the chat wipes open to show Claude Code's real terminal underneath). `StatusTag` crossfades a status ring and its label. Sections built from these use `ShowcaseSection` in `src/sections/showcase`.

Harness (in `mock/harness`): `HarnessShell` draws the full Hari window at `HARNESS_SIZE` (1440×900): wallpaper, title bar, sidebar or rail, main card and usage footer, in the `--color-hx-*` colours (light Hari on the pearl page, dark Hari on the dark page). The sidebar or rail and the main card are frosted panes (`.hari-hx-pane`, backdrop blur 14px); the `frost` glass option adds one blurred copy of the wallpaper (`.hari-hx-frost`). Views: `HxAgents`, `HxWhiteboard`, `HxBrowser`, `HxActivity`, `HxPhone`, `HxFocus`, `HxBoard`, `HxOrchestrator`, `HxMonos`, `HxInteractive`. Views for the new sections (temporary `more=full`): `mock/harness/ThreadCostViews.tsx` has `HxOverview`, `HxTasksMode`, `HxImprove`, `HxQueue`, `HxVisualAnswer`, `HxUsage`, `HxAccounts`, `HxContext`, `HxProcess`, `HxDebug`; `mock/harness/DeskViews.tsx` has `HxGit`, `HxPlan`, `HxIssues`, `HxMcp`, `HxEditor`, `HxWallpaper`, `HxTheme`, `HxLook`, `HxWindows`, `HxZen`. Other tools appear by name only (text, no logos). Show them through `CropView`. `CropView version="r3"` (Round 3) keeps a margin on both sides of the focus region and fades only that margin (`.hari-fade-rim-*`), with the bottom fading just above a two-line caption; pair it with `FocusTile wide` and the feature's `short` line. Mark parts with the helpers in `mock/harness/parts.tsx`: `hxIn(kind, ms)` for a part that plays in the `moment` motion, `hxKey(main?)` for the feature itself (ringed by `spot`; `main` is the phone zoom target). Don't put `rise`/`pop` on parts that already use a transform class; arrows that `draw` need `pathLength={1}`.

Android app (in `mock/android`): the real Hari phone app rebuilt in code, so it can be edited instead of re-shot. `PhoneShell` draws the phone at `PHONE_SIZE` (406×864: 8px bezel around a 390×848 screen): a wallpaper (unset `wall`: the photo wallpaper `.hari-ph-wall-photo`, by default the desktop dusk wallpaper blurred 3px and dimmed a little for the text; another desktop wallpaper under `data-ph-wall="desk-dusk|desk-sunset|desk-moon|desk-rain"`; the Radha Krishna garden or Mor pankh feather, blurred 2px, under `data-ph-wall="garden|feather"`; the phone section gives its five cards five different walls (the four desktop walls; the `mix`, garden and feather options are kept in the gallery), and the one-window section and hero follow the Phone wall variant). Phone text follows Android sizes (13px small print, 15px body, 16–16.5px titles at the 406px phone width), and stages show the phone at about 0.8 scale so it stays readable. Each wall sets the phone accent (`--color-ph-accent`, `-soft`, `on-accent`) to its own hue, so links, progress, switches and icons match the picture. Cards inside the phone are frosted: a light white tint (`--color-ph-card`) over the already-blurred wallpaper, no backdrop blur, status bar with a punch-hole camera, and the five-tab bar (`tab` share/computer/sessions/recent/more, or `null` for system screens). Screens: `PhShare` (`approval` shows the notification banner, `fresh` ms brings in a new file), `PhComputer`, `PhApps`, `PhRecent` (`more` opens the More menu), `PhQuickTiles`, `PhApproval`; all listed in `PHONE_SCREENS`. `PhoneStage` scales the phone to its card (`fit` of the width, `top` offset; below 480px wide every card uses one size), fades its bottom 7rem into the card (`.hari-fade-phone`, a mask like the harness crops), rises it in once in view and sets the harness motion attributes, so `hxIn`/`hxKey` work the same as on the desktop harness. The `peek` kind drops a banner in, holds it and lets it leave (3.2s, once); still mode shows it in place, reduced motion hides it.

- The app is always dark: it uses the `--color-ph-*` tokens, which don't flip with the page. `--color-ph-accent` (the harness blue) recolours every screen.
- Text uses Geist (`font-app`), not the phone's system font.
- **Demo data only.** Never copy real names, projects, PR numbers, session titles, passwords or the real status-bar icons from the reference screenshots.
- `PhoneStage` `fade`: `edge` fades the phone into the card bottom (caption on top); `caption` starts the phone 32px from the top and fades it out just above a bottom caption (`.hari-fade-phone-cap`), like the harness crops.
- Used by `PhoneSection`, caption at the bottom on the plain well, like every other card. Layout (`phlayout`, settled 2026-12-08 on `tall`, backup tag `backup/phone-layout-2026-12-08`): `tall` a swipe row of portrait cards that runs to the screen edges (`.hari-bleed-row`: starts and snaps in line with the page content) with arrow buttons. Retired: `bento` five `FocusTile`s, spans 4·4·4 then 6·6, one per row on phones. Gallery only: `switcher` (one phone beside a `ListPreview`), `stack` (cards that stick and stack while scrolling), caption on top (`phcap=top`), and `stage="glow"` (a blue glow from the card bottom on the dark page, made for the caption-on-top phone rising from the edge).

Feature visuals (in `mock/visuals`): `AgentsVisual`, `WhiteboardVisual`, `BrowserVisual`, `ActivityVisual`, `PhoneVisual`, `FocusVisual`, `BoardVisual`, `OrchestratorVisual`, `MonosVisual`, `InteractiveVisual`. Abstract, 560×300, page colours, every edge faded (`.hari-fade-soft`), played once in view (rise and line drawing), no loops.

These copy the app's real sizes (they render inside a `ScaleFrame`), so they may use the
app's own pixel radii and type. Real Hari copy only; generic project names.

### Changelog (`src/sections/changelog`, `/changelog`)

Built from `src/data/changelog.json`, which `npm run changelog -- "<xlsx>"` writes from the
feature inventory. The script keeps Hari-only features with a date, renames areas to public
names and drops sentences with internal notes (reports, specs, code paths, ids), so some cards
show a title only. Each feature also carries its feature group ("Focus mode", 59 of them; Monos
become Sakhas). Never publish the inventory's status, commit, test or spec columns.

- **Families:** twenty areas fall into six colour families (Agents teal, Chat purple, Phone rose,
  Code amber, Look blue, System slate). Tags, ticks, bars and the filter all use them.
- **Timeline** (`Timeline.tsx`, the page): months (`text-heading`), then days down a hairline
  (`.hari-log-line`, a peacock dot per day; the date sits beside the rows and stays in view while
  its day scrolls), then one quiet row per feature (`LogEntry`, `.hari-log-row`: family dot +
  area, title in `text-body`, first sentence in `text-small`). No big heading per day.
- **Side index** (lg and up): sticky beside the timeline, lists months with counts and the days of
  the month you are reading. A peacock mark glides to the current day (`.hari-log-mark`, shared
  layout, `SPRING.soft`); clicking jumps through `useScrollToId` (Lenis, clear of the navbar).
  Below lg it becomes a row of month chips.
- **Controls** (top of both views): a `SearchField` beside a Days | Features switch
  (`GlidingTabs`; the view lives in the URL as `?view=features`), then the filter by kind of work,
  and a match count while searching. Search matches every word in the title, summary, body, area
  or feature; empty groups and days drop out, and nothing left shows "Nothing matches".
- **By feature** (`ByFeature.tsx`): the six families as headings, then each feature group, biggest
  first, with its changes newest first in the same hairline rows (the date replaces the area). A
  group's family is the one most of its changes fall in, worked out from all the data so a search
  never moves it. The side index lists families and, for the one you are reading, its features
  by short name (the bracketed part dropped; the full name heads the group).
- **The sheet:** any row (or card) grows into the full description (shared element transition,
  `SPRING.soft`; `.hari-log-open` is solid). Esc, the close button or the scrim closes it and
  focus returns to the row.
- **Earlier formats** (gallery only, marked off): day reels, one feature per reel, film strip and
  stories, built from `FeatureCard` (`.hari-log-card`, sizes sm/md/lg) and the `TickRail`.
- Don't: wrap months or days in `<section>` (the off-screen pause tags every section in `main`
  before hydration); animate rows or the index with anything but transform and opacity; write
  descriptions by hand in the JSON (fix the script instead).

### New sections (`src/sections/more`, temporary)

Shown only with the `more` variant set to `full` ("Sections: With new" in the panel, or `?more=full`); `MoreGate` hides them otherwise. Remove the gate (and the losing option) when one wins.

- `FocusGrid` (exported from `showcase/ShowcaseSection.tsx`) takes any `GridFeature` list: id, title, line, short, tint and a `harness` crop (view, focus, anchor). Spans run 7·5, 5·7, then 12, so five cards fill three rows.
- `HarnessSection` (`MoreParts.tsx`): intro and a five-card `FocusGrid`. Used by `ThreadSection` (after Many agents) and `CostSection` (after Phone).
- `AllFeaturesLink`: a quiet line ("These are the highlights. N in all.") and one secondary button, "See them all", to `/changelog?view=features`. It appears once, under the last feature grid (`DeskTabs`), never under every grid. N is the changelog's feature count, passed from `app/page.tsx` (server), so the data stays out of the browser bundle.
- `DeskTabs`: one section with `GlidingTabs` (Ship the code, Make it yours, Everything else). Only the open tab is on the page (15 live windows at once made switching stutter). A switch uses `SLIDE_SWAP`, like the hero: the old tab fades and slides out in the same grid cell while the new one comes in. Card tabs have five cards each, so they share one height; Everything else is shorter, and the section shrinks once the old tab has gone. The tab id lives in the URL hash (`/#make-it-yours` opens that tab and scrolls to the section); a click replaces the hash and adds no history entry. Everything else is a plain hairline list, no pictures.
- Copy lives in `NEVER_LOSE_THREAD`, `SEE_THE_COST` and `REST_OF_DESK` in `data/landing.ts`. A card's `short` line adds something the title doesn't say; never repeat the title.

### Variants and the gallery

**Hero background** (`lhero`, temporary, both modes): `rays` (default) or `wall`.
- `rays`: light falling from the top. Dark keeps its glowing peacock beams; light gets a teal glow plus the same shader in ink (`lightMode`), so it reads on the pearl canvas.
- `wall`: Hari's own wallpaper, blurred and faded behind the headline: misty dawn in light, moon lake in dark, with a pool of the page colour behind the text. No rays.
- `both`: the wall with the rays falling over it and the peacock glow at the top.

Default is `both`. **Light-mode rays** (`lrays`): `warm` (blossom terracotta ink, matches the bright walls; default), `peacock` (the earlier teal ink) or `off` (light mode then looks like `wall`). Dark mode ignores it.

**Harness buttons:** `HxButton` in the harness parts. `primary` is the accent fill with `hx-on-accent` text (one main action per view, as the app's `bg-accent` buttons); `glass` is the thin-outline secondary. No black-filled buttons: the ink fill belongs only to the composer's send button (the app's `primary-action`). **Queue:** the queued messages sit in a tray on the composer's top edge (rounded top, no bottom border, inset 8px), one row per message with Steer, edit and delete as ghost buttons, as mono-clone `MessageQueue`.

**Phone colours** (`phscheme`): `auto` draws the phone in the app's light palette on the light page (frosted white over a brighter wallpaper, deeper accents per wall) and dark on the dark page; `dark` keeps it dark everywhere. The device body stays dark. Phone cards take the Light cards setting like the harness cards.

**Window body:** one sheet of frosted glass under the title bar holds the sidebar, the inset card and the status bar, so they read as one piece (one blurred layer per window). Its top edge fades in under the sharp wallpaper strip behind the title bar; only the glass fades, never the content. Usage meters: Claude, Codex, Antigravity, Cursor, OpenCode; Cursor hides below 1024px, Antigravity and OpenCode below 1280px.

**Theme toggle** (temporary): a round sun/moon button at the bottom right, always shown while the looks are compared. It sets the Page variant (`light` or `dark`), so the choice survives a reload; `auto` follows the system. Remove it with the panel.
- Retired (gallery only): `plain`, and `glow` (the teal glow with blue and pink side spots).

**Light looks** (temporary, light mode only; dark is untouched). Backup of every first option: tag `backup/light-looks-v1`.
- `lcards`: the card behind each product window: `white` (default, lifts with a soft shadow) or `mist` (faint peacock wash). Both turn off the grain, which multiplied white into grey. Retired: `grey`, `glow`.
- `lwall`: `bright` (default: moon lake, rain and valley swap for misty dawn, sunset and meadow at full strength, with a thinner shell) or `app` (night wallpapers at half strength, as the app). Light Hari on a dark wallpaper is what made light cards read grey-blue.

They are set on `<html>` by the panel and also on the hero and showcase-grid wrappers, so gallery entries can show them.

**Visual font** (`uifont`): `inter` (default, like the app). `geist` is retired and kept in the gallery. The value sets `data-uifont` on `<html>`; `[data-uifont="geist"]` re-declares `--font-visual`, `--font-ui` and `--font-app`, so it also works on a gallery wrapper.

**Page font** (`pagefont`, settled 2026-12-08 on `current`; the others are retired, gallery only): `current` (Hanken Grotesk headings, Geist text), `inter-text` (Hanken headings, Inter text) or `inter` (Inter everywhere). It sets `data-pagefont` on `<html>`; the rule re-declares `--font-display` / `--font-page` and `font-family`, so a gallery wrapper works too.

**Agents strip** (`strip`, settled 2026-12-08 on `float`): `tray` (retired 2026-12-08, kept as the Premium reference in the gallery: a glass bar pulled up under the hero, count on the left, ticker inside), `side` (retired 2026-12-08, label on the left, logos beside it, on a soft full-width band, `bg-pearl-3/50`, no borders: the common logo-bar layout), `card` (retired, the white bento card), `picker` (retired 2026-12-08, gallery only: the app's agent picker: one glass pill, a gliding fill, a click picks and stops it, with a pause button), `grid` (retired, every logo still, with the count), `cta` (retired, the marks and four names under the hero downloads; the strip section renders nothing) or `float` (final, the default: the title above a bare ticker, on the same soft borderless band as `side`). Research behind grid and cta: recognisable logos are what build trust, and rotating content tends to be skipped like ads.

**Wheel feel** (`wheel`, temporary, perf test): `smooth` (default, Lenis lerp 0.095), `quick` (lerp 0.2: about 90% of the distance in 170 ms) or `native` (the browser wheel; scroll-linked pieces step on notched mice). Applied live through `lenis.options`; touch and reduced motion stay native either way. No gallery entry: it is a feel, not a look.

**Speed** (`perf`, temporary, perf test): `standard` (default) or `lean`. Lean sets `data-perf="lean"` on <html> and `BLUR_SWAP` becomes a plain crossfade (no blur). A lighter off-screen pause rule was tried and measured worse (more style work, since unlisted loops kept running), so the pause stays as is.

**Closing band** (`free`): `hero` (default) reuses the hero background: `.hari-hero` with `data-lhero="both"`, the page's `lwall`, and `Rays kind="beams"` with the page's `lrays`, on the normal page tones. `.hari-hero-close` fades the wallpaper in at the top as well as out at the bottom, so both edges are soft, and the band keeps less space under the buttons. `aurora` and `wallpaper` are retired and kept in the gallery.

- `useVariants()` reads the temporary variants (URL, then localStorage, then defaults).
  `<VariantScope value={{...}}>` overrides them for everything inside it (scopes nest), so one
  page can show several variants side by side.
- The library (the home page) shows every look, layout, card style, hero, band and
  playful detail built so far, each under its plain name and its design term, rendered from the
  real components. Its entries live in `src/sections/gallery/entries.tsx`.
- **Retiring a component never removes it from the library.** Keep the
  component and its entry; mark the entry `off` (shown as "Retired"). Every new variant
  gets an entry in the same change.
- **Readable visuals (settled 2026-12-08: wider letters on, the other two retired; the variant panel and the light/dark switch are gone, the page follows the system theme).** Three on/off switches for the small text in the
  harness cards, each with a gallery entry: **Bigger crop** (`vzoom`: `CropView minScale` keeps the
  view at least 0.72× by showing less of the window, centred on the `main` part; an edge the zoom
  cuts through fades over 3% with `.hari-fade-zoom`), **Wider letters** (`vtrack`: 0.012em
  tracking, 0.02em on dark) and **Text backing** (`vscrim`: more opaque glass behind harness and
  phone text, so the wallpaper shows less through it).

### Motion hooks (`src/ui/motion.ts`)

`useReduced`, `usePageVisible`, `useInView`, `useInViewLoop`, `useStepper`,
`useTypewriter`, `useLocalTime`, `useMediaQuery`, `usePlatform`, `useScrollToId` (jump to an id through Lenis, clear of the navbar); constants `EASE`,
`DURATION`, `SPRING`, `BLUR_SWAP`, `SLIDE_SWAP`, `useSwapDirection`.

## 8. Copy voice

- Plain words a new user knows. "Approve a step from the notification", not "remote HITL".
- Sentence case. No eyebrows, no all-caps labels (the navbar links are the one exception), no `→`, no numbered markers.
- Tile captions: **Title.** then one line, under 70 characters.
- "Replaces: …" lines use generic names (a chat tab, a task app), never other brands.
- Numbers must match the repos: 13 agent providers, LOCAL-FEATURES count (`HARI_STATS`).

## 9. Adding a component

1. Read `AddingComponents.md`, then check this file and the library for something that already fits.
2. If not, build it in `src/ui/primitives` (or `src/ui/mock` for app UI) using tokens only.
3. Export it from `src/ui/index.ts` (or `src/ui/mock/index.ts`).
4. Add a row to section 7, a gallery entry and its names (see `AddingComponents.md`).
5. Only then use it in a section or tile.
6. Run `npx tsc --noEmit`, `npm run lint` and the one-off grep:
   `grep -rnE "#[0-9a-fA-F]{6}|rounded-\[|duration-\[|text-\[[0-9]" src/sections src/tiles`
   (should print nothing), and `grep -rn "rounded-full" src/sections src/ui/primitives`: every
   hit must be a dot, avatar, switch or thin progress track.

### Gotchas
- **Alignment:** buttons in one row are one element each (no wrapper padding), so they share a height. Mixed-size text in one line (name + version) uses `items-baseline`; separated metadata uses a flex row with `·` spans, not inline text. Pause buttons sit inside the window they control (stage padding + 12px), or centred on the element beside them. Tile captions start right under the screen, so their first lines line up across a row.

- **`cn` only joins classes; it doesn't merge them.** To hide a component that sets its own
  `display` (Button, PauseButton), use `max-sm:hidden` / `max-md:hidden`, not
  `hidden sm:inline-flex`: the component's `inline-flex` would win.
- **Write `backdrop-filter` once, without the `-webkit-` copy.** The CSS build adds the prefix
  itself; writing both makes it keep only the prefixed one, which Chrome and Edge ignore.
