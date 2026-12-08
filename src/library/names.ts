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
}

/** Origin of every entry that has no `from` / `added` of its own. */
export const FIRST_IMPORT = { from: "Hari landing page (hari-landing)", added: "2026-12-08" } as const;

export const NAMES: Record<string, ComponentNames> = {
  // Premium reference
  "strip-tray": { name: "Liquid glass tray", aka: "The frosted glass bar with logos in it" },
  "premium-cards": { name: "Lit sheet cards", aka: "Cards that look like paper with light on them" },
  "premium-faq": { name: "Single-card accordion", aka: "Questions and answers in one card" },
  "premium-tabs": { name: "Sunken segmented control", aka: "Tabs pressed into the page with a raised pill" },
  "premium-text": { name: "Soft ink type colour", aka: "Text that isn't pure black" },
  "premium-band": { name: "Top-lit band", aka: "A section with light shining from above" },
  "premium-visuals": { name: "Soft UI text in mockups", aka: "Gentler text inside the app pictures" },
  "readable-zoom": { name: "Minimum-scale crop", aka: "Zoom in so the small text gets bigger" },
  "readable-track": { name: "Optical tracking for small text", aka: "A little more space between letters" },
  "readable-scrim": { name: "Text scrim", aka: "A darker layer behind text so it's easier to read" },
  // Page colour
  "tone-light": { name: "Light theme", aka: "Light mode" },
  "tone-dark": { name: "Dark theme with glow", aka: "Dark mode" },
  // Headings
  "heading-big": { name: "Kicker heading", aka: "Small label above a big title" },
  "heading-duo": { name: "Split-weight headline", aka: "Title with one dark part and one grey part" },
  "headline-copy": { name: "Headline copy variants", aka: "Different wordings for the main title" },
  // Card grids
  "grid-uniform": { name: "Uniform bento grid", aka: "Cards in equal boxes" },
  "grid-wide": { name: "Asymmetric bento grid", aka: "One big card and smaller ones beside it" },
  // Card styles
  "cards-current": { name: "Live demo cards", aka: "Cards with little moving app demos" },
  "cards-harness-first": { name: "Zoom-to-focus crop", aka: "Card showing a close-up of the app" },
  "cards-harness-new": { name: "Centred crop", aka: "Close-up of the app, centred" },
  "cards-harness-r3": { name: "Margin-fade crop", aka: "Close-up that fades at the edges" },
  "cards-moment": { name: "Staggered scroll entrance", aka: "Parts pop in one after another as you scroll" },
  "cards-glide": { name: "Ken Burns pan", aka: "Slow camera move across the picture" },
  "cards-plain": { name: "Plain crop", aka: "Just the picture, nothing highlighted" },
  "cards-spot": { name: "Spotlight", aka: "Dim everything except one part" },
  "cards-fade-v1": { name: "Long gradient mask", aka: "Picture fades out slowly at the edges" },
  "cards-fade-v2": { name: "Short gradient mask", aka: "Picture fades out quickly at the edges" },
  "light-cards-white": { name: "Elevated white cards", aka: "White cards with a soft shadow" },
  "light-cards-mist": { name: "Tinted wash cards", aka: "Cards with a light colour mist" },
  "light-cards-glow": { name: "Colour bloom cards", aka: "Cards glowing with the wallpaper's colours" },
  "light-walls-app": { name: "Washed wallpaper cards", aka: "Faded wallpaper behind the app" },
  "cards-hx-grain": { name: "Noise overlay", aka: "Film grain on the cards" },
  "cards-no-grain": { name: "Clean surface", aka: "Cards without grain" },
  "cards-visual": { name: "Flat illustration cards", aka: "Drawn pictures instead of screenshots" },
  "cards-visual-glow": { name: "Dot grid backdrop", aka: "Dotted background with a glow" },
  "cards-visual-grain": { name: "Grain texture backdrop", aka: "Grainy background" },
  // Hero
  "navbar-wide": { name: "Floating navbar", aka: "Top menu that hovers over the page" },
  "hero-bg-rays": { name: "Light rays shader", aka: "Beams of light behind the title" },
  "hero-bg-both": { name: "Layered hero backdrop", aka: "Wallpaper with light beams on top" },
  "hero-bg-both-peacock": { name: "Tinted light rays", aka: "Blue-green light beams" },
  "hero-bg-both-deep": { name: "High-intensity light rays", aka: "Stronger warm light beams" },
  "light-hero-glow": { name: "Radial gradient glow", aka: "Soft coloured glow spots" },
  "light-hero-wall": { name: "Blurred image wash", aka: "Blurry wallpaper behind the title" },
  "light-hero-plain": { name: "Plain canvas hero", aka: "No background, just the page" },
  "hero-bg-both-off": { name: "Static image hero", aka: "Wallpaper without light beams" },
  "hero-visual-font-geist": { name: "Product UI typeface", aka: "The font inside the app pictures" },
  "hero-page-font-inter-text": { name: "Type pairing", aka: "One font for titles, another for text" },
  "hero-page-font-inter": { name: "Single typeface", aka: "One font everywhere" },
  "hero-tour": { name: "Guided product tour", aka: "The app showing its screens one by one" },
  "hero-size-86": { name: "Large display headline", aka: "Very big title" },
  "hero-headline-agents": { name: "Headline variant", aka: "Another wording for the title" },
  "hero-compare": { name: "Before / after split", aka: "Without it vs. with it, side by side" },
  "hero-harness": { name: "Interactive product tour", aka: "The whole app with tabs you can click" },
  "hero-rays-beams": { name: "Volumetric light rays", aka: "3D-looking light beams" },
  "hero-rays-side": { name: "Corner light shafts", aka: "Light coming in from the corners" },
  "hero-harness-plain-frame": { name: "Bezel-less stage", aka: "App picture without a frame" },
  "hero-layers": { name: "Exploded view", aka: "The app splits into layers as you scroll" },
  "hero-stickers": { name: "Decals", aka: "Stickers scattered around" },
  "hero-props": { name: "Parallax props", aka: "Objects that float at different speeds" },
  "hero-composer": { name: "Prompt-chip hero", aka: "Click a suggestion and watch it type" },
  // Dark bands
  "cta-size-hero": { name: "Display closing headline", aka: "Big title at the end of the page" },
  "band-aurora": { name: "Aurora gradient", aka: "Northern-lights colours behind a section" },
  "band-wallpaper": { name: "Photo backdrop band", aka: "A section with a picture behind it" },
  "band-curved": { name: "Curved section divider", aka: "A section with a rounded edge" },
  "band-hero": { name: "Bookend band", aka: "The ending looks like the beginning" },
  // Feature layouts
  "layout-chapters": { name: "Chapter layout", aka: "Big picture, then small cards, per topic" },
  "layout-wall": { name: "Masonry grid", aka: "A wall of cards" },
  "layout-tray": { name: "Framed bento tray", aka: "All the cards inside one dark box" },
  "layout-tabs": { name: "Tabbed explorer", aka: "Tabs that switch the picture" },
  "layout-overview": { name: "Expanding cards", aka: "Strips that widen when you click them" },
  "layout-list-preview": { name: "Master–detail list", aka: "A list on the left, preview on the right" },
  "layout-numbers": { name: "Stat tiles", aka: "Big numbers in boxes" },
  "layout-works-with": { name: "Integration grid", aka: "Logos of the tools it works with" },
  "layout-marquee": { name: "Logo marquee", aka: "Logos sliding across in a loop" },
  "strip-side": { name: "Logo bar", aka: "A row of logos with a label" },
  "strip-card": { name: "Logo card", aka: "Logos in a white card" },
  "strip-picker": { name: "Segmented logo picker", aka: "Logos as buttons you can pick" },
  "strip-grid": { name: "Static logo grid", aka: "All the logos, standing still" },
  "strip-cta": { name: "Above-the-fold logo row", aka: "Logos right under the download buttons" },
  "layout-faq": { name: "Accordion", aka: "Questions that open when you click" },
  // Navigation looks
  "look-side-rail": { name: "Scroll-spy side rail", aka: "Side menu that follows where you are" },
  "look-time-rail": { name: "Timeline ruler", aka: "A clock scale down the side" },
  "look-dock": { name: "Scroll-driven fly-in", aka: "Windows fly into the app as you scroll" },
  // Playful details
  "detail-notes": { name: "Sketch annotations", aka: "Handwritten notes with arrows" },
  "detail-mascot": { name: "Idle-animation mascot", aka: "A little character that moves" },
  "detail-send": { name: "Send micro-interaction", aka: "The send button's little animation" },
  "detail-cursor": { name: "Pointer follower", aka: "A custom mouse pointer" },
  // New sections
  "more-thread": { name: "Cropped-window bento", aka: "Five app close-ups with a link" },
  "more-cost": { name: "Cropped-window bento (cost)", aka: "Five app close-ups about cost" },
  "more-desk": { name: "Stacked-cell crossfade tabs", aka: "Tabs that fade between panels in place" },
  // Phone
  "phone-section": { name: "Scroll-snap carousel", aka: "Swipe sideways through phone cards" },
  "phone-dark-always": { name: "Fixed colour scheme", aka: "Phone always in dark mode" },
  "phone-caption-top": { name: "Device-frame bento, top caption", aka: "Phone rising from the card's edge" },
  "phone-layout-bento": { name: "Device-frame bento", aka: "Phones in a grid of cards" },
  "phone-layout-switcher": { name: "List + device preview", aka: "One phone, pick the screen from a list" },
  "phone-layout-stack": { name: "Sticky scroll stack", aka: "Cards that pile up as you scroll" },
  "phone-glow": { name: "Radial backlight", aka: "Glow under the phone" },
  "phone-section-dark-stage": { name: "Always-dark stage", aka: "Dark box behind the phone" },
  "phone-wall-garden": { name: "Photo wallpaper (garden)", aka: "Garden picture on the phone" },
  "phone-wall-feather": { name: "Photo wallpaper (feather)", aka: "Peacock feather on the phone" },
  "phone-wall-mix": { name: "Per-card wallpapers", aka: "A different picture on each phone" },
  "phone-wall-desktop": { name: "Shared softened wallpapers", aka: "Same wallpapers as the computer" },
  "phone-grain": { name: "Noise overlay (phone)", aka: "Film grain on the phone cards" },
  "phone-no-grain": { name: "Clean surface (phone)", aka: "Phone cards without grain" },
  "phone-screens-still": { name: "Static app screens", aka: "Phone screens, not moving" },
  "phone-screens-moment": { name: "Staggered screen entrance", aka: "Phone screens building up piece by piece" },
  "phone-hero-tab": { name: "Device tab in a product tour", aka: "The phone tab in the app tour" },
  // Changelog
  "changelog-timeline": { name: "Timeline with sticky index", aka: "Updates by date with a side menu" },
  "changelog-features": { name: "Faceted list with search", aka: "Updates grouped by feature, searchable" },
  "changelog-day": { name: "Full-screen scroll snap reels", aka: "One day per screen, swipe through" },
  "changelog-feature": { name: "Feature reels", aka: "One feature per screen" },
  "changelog-film": { name: "Pinned horizontal scroll", aka: "A film strip that moves sideways as you scroll" },
  "changelog-stories": { name: "Auto-advancing stories", aka: "Updates like Instagram stories" },
};
