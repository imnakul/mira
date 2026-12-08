/**
 * Every component's names and where it came from. Keyed by the entry id in
 * `src/sections/gallery/entries.tsx`. `npm run check:names` fails if an entry has none.
 * Rules for new entries: AddingComponents.md.
 */
export interface ComponentNames {
  /** What designers and engineers call it. */
  name: string;
  /** How people describe it in plain words. */
  aka: string;
  /** The project it was first built for. Left out: the first import from Hari's landing page. */
  from?: string;
  /** The day it was added to Murli UI (YYYY-MM-DD). Left out: the first import. */
  added?: string;
  /** 2 to 5 lowercase words people might search by. Reuse existing tags (see TAGS). */
  tags: string[];
  /** Who made it. Left out: GKK (our own work). Set it for anything picked from another site. */
  source?: Source;
}

/** Who made a component, linked. */
export interface Source {
  /** The maker or site, e.g. "GKK" or "Linear". */
  name: string;
  /** Where to see it: the maker's site, or the exact page it was picked from. */
  url: string;
  /** For picked components: the day it was captured (YYYY-MM-DD). */
  picked?: string;
}

/** Our own components. */
export const GKK: Source = { name: "GKK", url: "https://nakulsrivastava.com" };

/** Origin of every entry that has no `from` / `added` of its own. */
export const FIRST_IMPORT = { from: "Hari landing page (hari-landing)", added: "2026-12-08" } as const;

export const NAMES: Record<string, ComponentNames> = {
  // Premium reference
  "strip-tray": { name: "Liquid glass tray", aka: "The frosted glass bar with logos in it", tags: ["glass", "logos", "layout"] },
  "premium-cards": { name: "Lit sheet cards", aka: "Cards that look like paper with light on them", tags: ["cards", "surface", "light"] },
  "premium-faq": { name: "Single-card accordion", aka: "Questions and answers in one card", tags: ["accordion", "interactive"] },
  "premium-tabs": { name: "Sunken segmented control", aka: "Tabs pressed into the page with a raised pill", tags: ["tabs", "interactive"] },
  "premium-text": { name: "Soft ink type colour", aka: "Text that isn't pure black", tags: ["type", "colour", "readability"] },
  "premium-band": { name: "Top-lit band", aka: "A section with light shining from above", tags: ["background", "dark", "light"] },
  "premium-visuals": { name: "Soft UI text in mockups", aka: "Gentler text inside the app pictures", tags: ["type", "readability", "mockup"] },
  "readable-zoom": { name: "Minimum-scale crop", aka: "Zoom in so the small text gets bigger", tags: ["readability", "mockup", "crop"] },
  "readable-track": { name: "Optical tracking for small text", aka: "A little more space between letters", tags: ["type", "readability"] },
  "readable-scrim": { name: "Text scrim", aka: "A darker layer behind text so it's easier to read", tags: ["readability", "background"] },
  // Page colour
  "tone-light": { name: "Light theme", aka: "Light mode", tags: ["colour", "theme"] },
  "tone-dark": { name: "Dark theme with glow", aka: "Dark mode", tags: ["colour", "theme", "dark", "glow"] },
  // Headings
  "heading-big": { name: "Kicker heading", aka: "Small label above a big title", tags: ["type", "heading"] },
  "heading-duo": { name: "Split-weight headline", aka: "Title with one dark part and one grey part", tags: ["type", "heading"] },
  "headline-copy": { name: "Headline copy variants", aka: "Different wordings for the main title", tags: ["type", "heading", "copy"] },
  // Card grids
  "grid-uniform": { name: "Uniform bento grid", aka: "Cards in equal boxes", tags: ["layout", "bento"] },
  "grid-wide": { name: "Asymmetric bento grid", aka: "One big card and smaller ones beside it", tags: ["layout", "bento"] },
  // Card styles
  "cards-current": { name: "Live demo cards", aka: "Cards with little moving app demos", tags: ["cards", "motion", "mockup"] },
  "cards-harness-first": { name: "Zoom-to-focus crop", aka: "Card showing a close-up of the app", tags: ["cards", "crop", "mockup"] },
  "cards-harness-new": { name: "Centred crop", aka: "Close-up of the app, centred", tags: ["cards", "crop", "mockup"] },
  "cards-harness-r3": { name: "Margin-fade crop", aka: "Close-up that fades at the edges", tags: ["cards", "crop", "mask"] },
  "cards-moment": { name: "Staggered scroll entrance", aka: "Parts pop in one after another as you scroll", tags: ["cards", "motion", "scroll"] },
  "cards-glide": { name: "Ken Burns pan", aka: "Slow camera move across the picture", tags: ["cards", "motion"] },
  "cards-plain": { name: "Plain crop", aka: "Just the picture, nothing highlighted", tags: ["cards", "crop"] },
  "cards-spot": { name: "Spotlight", aka: "Dim everything except one part", tags: ["cards", "glow", "interactive"] },
  "cards-fade-v1": { name: "Long gradient mask", aka: "Picture fades out slowly at the edges", tags: ["cards", "mask"] },
  "cards-fade-v2": { name: "Short gradient mask", aka: "Picture fades out quickly at the edges", tags: ["cards", "mask"] },
  "light-cards-white": { name: "Elevated white cards", aka: "White cards with a soft shadow", tags: ["cards", "surface", "light"] },
  "light-cards-mist": { name: "Tinted wash cards", aka: "Cards with a light colour mist", tags: ["cards", "colour", "light"] },
  "light-cards-glow": { name: "Colour bloom cards", aka: "Cards glowing with the wallpaper's colours", tags: ["cards", "glow", "colour"] },
  "light-walls-app": { name: "Washed wallpaper cards", aka: "Faded wallpaper behind the app", tags: ["cards", "background", "image"] },
  "cards-hx-grain": { name: "Noise overlay", aka: "Film grain on the cards", tags: ["cards", "texture"] },
  "cards-no-grain": { name: "Clean surface", aka: "Cards without grain", tags: ["cards", "surface"] },
  "cards-visual": { name: "Flat illustration cards", aka: "Drawn pictures instead of screenshots", tags: ["cards", "illustration"] },
  "cards-visual-glow": { name: "Dot grid backdrop", aka: "Dotted background with a glow", tags: ["cards", "background", "pattern"] },
  "cards-visual-grain": { name: "Grain texture backdrop", aka: "Grainy background", tags: ["cards", "texture"] },
  // Hero
  "navbar-wide": { name: "Floating navbar", aka: "Top menu that hovers over the page", tags: ["navigation", "glass"] },
  "hero-bg-rays": { name: "Light rays shader", aka: "Beams of light behind the title", tags: ["hero", "background", "shader", "motion"] },
  "hero-bg-both": { name: "Layered hero backdrop", aka: "Wallpaper with light beams on top", tags: ["hero", "background", "shader"] },
  "hero-bg-both-peacock": { name: "Tinted light rays", aka: "Blue-green light beams", tags: ["hero", "background", "shader", "colour"] },
  "hero-bg-both-deep": { name: "High-intensity light rays", aka: "Stronger warm light beams", tags: ["hero", "background", "shader"] },
  "light-hero-glow": { name: "Radial gradient glow", aka: "Soft coloured glow spots", tags: ["hero", "background", "glow"] },
  "light-hero-wall": { name: "Blurred image wash", aka: "Blurry wallpaper behind the title", tags: ["hero", "background", "image"] },
  "light-hero-plain": { name: "Plain canvas hero", aka: "No background, just the page", tags: ["hero", "light"] },
  "hero-bg-both-off": { name: "Static image hero", aka: "Wallpaper without light beams", tags: ["hero", "background", "image"] },
  "hero-visual-font-geist": { name: "Product UI typeface", aka: "The font inside the app pictures", tags: ["type", "mockup"] },
  "hero-page-font-inter-text": { name: "Type pairing", aka: "One font for titles, another for text", tags: ["type"] },
  "hero-page-font-inter": { name: "Single typeface", aka: "One font everywhere", tags: ["type"] },
  "hero-tour": { name: "Guided product tour", aka: "The app showing its screens one by one", tags: ["hero", "motion", "mockup", "auto-play"] },
  "hero-size-86": { name: "Large display headline", aka: "Very big title", tags: ["hero", "type", "heading"] },
  "hero-headline-agents": { name: "Headline variant", aka: "Another wording for the title", tags: ["hero", "copy", "heading"] },
  "hero-compare": { name: "Before / after split", aka: "Without it vs. with it, side by side", tags: ["hero", "tabs", "interactive"] },
  "hero-harness": { name: "Interactive product tour", aka: "The whole app with tabs you can click", tags: ["hero", "mockup", "interactive"] },
  "hero-rays-beams": { name: "Volumetric light rays", aka: "3D-looking light beams", tags: ["hero", "background", "shader"] },
  "hero-rays-side": { name: "Corner light shafts", aka: "Light coming in from the corners", tags: ["hero", "background", "shader"] },
  "hero-harness-plain-frame": { name: "Bezel-less stage", aka: "App picture without a frame", tags: ["hero", "mockup"] },
  "hero-layers": { name: "Exploded view", aka: "The app splits into layers as you scroll", tags: ["hero", "scroll", "motion", "parallax"] },
  "hero-stickers": { name: "Decals", aka: "Stickers scattered around", tags: ["hero", "playful"] },
  "hero-props": { name: "Parallax props", aka: "Objects that float at different speeds", tags: ["hero", "playful", "parallax"] },
  "hero-composer": { name: "Prompt-chip hero", aka: "Click a suggestion and watch it type", tags: ["hero", "interactive", "motion"] },
  // Dark bands
  "cta-size-hero": { name: "Display closing headline", aka: "Big title at the end of the page", tags: ["dark", "type", "heading"] },
  "band-aurora": { name: "Aurora gradient", aka: "Northern-lights colours behind a section", tags: ["dark", "background", "colour", "motion"] },
  "band-wallpaper": { name: "Photo backdrop band", aka: "A section with a picture behind it", tags: ["dark", "background", "image"] },
  "band-curved": { name: "Curved section divider", aka: "A section with a rounded edge", tags: ["dark", "divider"] },
  "band-hero": { name: "Bookend band", aka: "The ending looks like the beginning", tags: ["dark", "layout"] },
  // Feature layouts
  "layout-chapters": { name: "Chapter layout", aka: "Big picture, then small cards, per topic", tags: ["layout", "mockup"] },
  "layout-wall": { name: "Masonry grid", aka: "A wall of cards", tags: ["layout", "bento"] },
  "layout-tray": { name: "Framed bento tray", aka: "All the cards inside one dark box", tags: ["layout", "bento", "dark"] },
  "layout-tabs": { name: "Tabbed explorer", aka: "Tabs that switch the picture", tags: ["layout", "tabs", "interactive"] },
  "layout-overview": { name: "Expanding cards", aka: "Strips that widen when you click them", tags: ["layout", "interactive", "motion", "auto-play"] },
  "layout-list-preview": { name: "Master–detail list", aka: "A list on the left, preview on the right", tags: ["layout", "list", "interactive", "auto-play"] },
  "layout-numbers": { name: "Stat tiles", aka: "Big numbers in boxes", tags: ["layout", "stats"] },
  "layout-works-with": { name: "Integration grid", aka: "Logos of the tools it works with", tags: ["layout", "logos"] },
  "layout-marquee": { name: "Logo marquee", aka: "Logos sliding across in a loop", tags: ["logos", "motion", "auto-play"] },
  "strip-side": { name: "Logo bar", aka: "A row of logos with a label", tags: ["logos"] },
  "strip-card": { name: "Logo card", aka: "Logos in a white card", tags: ["logos", "cards"] },
  "strip-picker": { name: "Segmented logo picker", aka: "Logos as buttons you can pick", tags: ["logos", "tabs", "interactive"] },
  "strip-grid": { name: "Static logo grid", aka: "All the logos, standing still", tags: ["logos"] },
  "strip-cta": { name: "Above-the-fold logo row", aka: "Logos right under the download buttons", tags: ["logos", "hero"] },
  "layout-faq": { name: "Accordion", aka: "Questions that open when you click", tags: ["accordion", "interactive"] },
  // Navigation looks
  "look-side-rail": { name: "Scroll-spy side rail", aka: "Side menu that follows where you are", tags: ["navigation", "scroll"] },
  "look-time-rail": { name: "Timeline ruler", aka: "A clock scale down the side", tags: ["navigation", "scroll"] },
  "look-dock": { name: "Scroll-driven fly-in", aka: "Windows fly into the app as you scroll", tags: ["scroll", "motion", "parallax"] },
  // Playful details
  "detail-notes": { name: "Sketch annotations", aka: "Handwritten notes with arrows", tags: ["playful", "illustration", "motion"] },
  "detail-mascot": { name: "Idle-animation mascot", aka: "A little character that moves", tags: ["playful", "motion"] },
  "detail-send": { name: "Send micro-interaction", aka: "The send button's little animation", tags: ["playful", "interactive", "motion"] },
  "detail-cursor": { name: "Pointer follower", aka: "A custom mouse pointer", tags: ["playful", "interactive"] },
  // New sections
  "more-thread": { name: "Cropped-window bento", aka: "Five app close-ups with a link", tags: ["bento", "mockup"] },
  "more-cost": { name: "Cropped-window bento (cost)", aka: "Five app close-ups about cost", tags: ["bento", "mockup"] },
  "more-desk": { name: "Stacked-cell crossfade tabs", aka: "Tabs that fade between panels in place", tags: ["tabs", "interactive", "motion"] },
  // Phone
  "phone-section": { name: "Scroll-snap carousel", aka: "Swipe sideways through phone cards", tags: ["phone", "carousel", "scroll"] },
  "phone-dark-always": { name: "Fixed colour scheme", aka: "Phone always in dark mode", tags: ["phone", "dark"] },
  "phone-caption-top": { name: "Device-frame bento, top caption", aka: "Phone rising from the card's edge", tags: ["phone", "bento"] },
  "phone-layout-bento": { name: "Device-frame bento", aka: "Phones in a grid of cards", tags: ["phone", "bento"] },
  "phone-layout-switcher": { name: "List + device preview", aka: "One phone, pick the screen from a list", tags: ["phone", "list", "interactive"] },
  "phone-layout-stack": { name: "Sticky scroll stack", aka: "Cards that pile up as you scroll", tags: ["phone", "scroll"] },
  "phone-glow": { name: "Radial backlight", aka: "Glow under the phone", tags: ["phone", "glow", "background"] },
  "phone-section-dark-stage": { name: "Always-dark stage", aka: "Dark box behind the phone", tags: ["phone", "dark"] },
  "phone-wall-garden": { name: "Photo wallpaper (garden)", aka: "Garden picture on the phone", tags: ["phone", "background", "image"] },
  "phone-wall-feather": { name: "Photo wallpaper (feather)", aka: "Peacock feather on the phone", tags: ["phone", "background", "image"] },
  "phone-wall-mix": { name: "Per-card wallpapers", aka: "A different picture on each phone", tags: ["phone", "background", "image"] },
  "phone-wall-desktop": { name: "Shared softened wallpapers", aka: "Same wallpapers as the computer", tags: ["phone", "background", "image"] },
  "phone-grain": { name: "Noise overlay (phone)", aka: "Film grain on the phone cards", tags: ["phone", "texture"] },
  "phone-no-grain": { name: "Clean surface (phone)", aka: "Phone cards without grain", tags: ["phone", "surface"] },
  "phone-screens-still": { name: "Static app screens", aka: "Phone screens, not moving", tags: ["phone", "mockup"] },
  "phone-screens-moment": { name: "Staggered screen entrance", aka: "Phone screens building up piece by piece", tags: ["phone", "motion", "scroll"] },
  "phone-hero-tab": { name: "Device tab in a product tour", aka: "The phone tab in the app tour", tags: ["phone", "hero", "tabs"] },
  // Changelog
  "changelog-timeline": { name: "Timeline with sticky index", aka: "Updates by date with a side menu", tags: ["changelog", "navigation", "list"] },
  "changelog-features": { name: "Faceted list with search", aka: "Updates grouped by feature, searchable", tags: ["changelog", "search", "list"] },
  "changelog-day": { name: "Full-screen scroll snap reels", aka: "One day per screen, swipe through", tags: ["changelog", "scroll", "media"] },
  "changelog-feature": { name: "Feature reels", aka: "One feature per screen", tags: ["changelog", "media"] },
  "changelog-film": { name: "Pinned horizontal scroll", aka: "A film strip that moves sideways as you scroll", tags: ["changelog", "scroll", "motion"] },
  "changelog-stories": { name: "Auto-advancing stories", aka: "Updates like Instagram stories", tags: ["changelog", "media", "auto-play"] },
};

/** Every tag in use, most used first. */
export const TAGS: string[] = (() => {
  const count = new Map<string, number>();
  for (const n of Object.values(NAMES)) for (const t of n.tags) count.set(t, (count.get(t) ?? 0) + 1);
  return [...count].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([t]) => t);
})();
