"use client";

import { type ReactNode, useEffect, useState } from "react";
import { CHAPTERS, type ChapterId, HERO, ONE_WINDOW } from "@/data/landing";
import type { HariReleaseInfo } from "@/lib/releases";
import { PHONE_SCREENS, type PhoneScreenId, PhoneStage } from "@/ui/mock";
import { FocusTile, Annotation, ArrowRight, Button, CurvedEdge, FeatherCursor, Heading, PeacockMascot, SectionIntro, SendClick } from "@/ui";
import { ChangelogPreview } from "../changelog/GalleryPreview";
import { ExpandingOverview } from "../ExpandingOverview";
import { Faq } from "../Faq";
import { ChaptersLayout, TabsLayout, WallLayout } from "../features/FeaturesSection";
import { FreeSection } from "../FreeSection";
import { HeroSection } from "../hero/HeroSection";
import { ComposerHero } from "../looks/ComposerHero";
import { DockGhosts } from "../looks/DockGhosts";
import { SideRail } from "../looks/SideRail";
import { TimeRail } from "../looks/TimeRail";
import { ManyAgentsSection } from "../many-agents/ManyAgentsSection";
import { CostSection } from "../more/CostSection";
import { DeskTabs } from "../more/DeskTabs";
import { ThreadSection } from "../more/ThreadSection";
import { Navbar } from "../Navbar";
import { NumbersTray } from "../NumbersTray";
import { OneWindowSection } from "../one-window/OneWindowSection";
import { PhoneSection } from "../phone/PhoneSection";
import { ProviderMarquee } from "../ProviderMarquee";
import { SmallThings } from "../SmallThings";
import type { Variants } from "../variants/useVariant";
import { WorksWith } from "../WorksWith";

export interface GalleryEntry {
  id: string;
  /** The professional name for the effect or layout. */
  term: string;
  /** One plain line: what it is and where we used it. */
  plain: string;
  /** Variants forced for this entry; also the "recreate on the Hari page" link. */
  params?: Partial<Variants>;
  /** Show it on the dark page colour, whatever the gallery's own switch says. */
  dark?: boolean;
  /** Kept in code but not on the Hari page right now. */
  off?: boolean;
  render: (release: HariReleaseInfo) => ReactNode;
}

export interface GalleryGroup {
  id: string;
  title: string;
  entries: GalleryEntry[];
}

/** Steps through the chapters so the rails show their moving highlight. */
function useChapterCycle(ms = 2200): ChapterId {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = window.setInterval(() => setI((n) => (n + 1) % CHAPTERS.length), ms);
    return () => window.clearInterval(t);
  }, [ms]);
  return CHAPTERS[i].id;
}

/**
 * A frame for pieces that pin themselves to the screen (fixed position). The
 * transform makes the frame their screen, so they stay inside it.
 */
function PinnedFrame({ children, tall = false }: { children: ReactNode; tall?: boolean }): ReactNode {
  return (
    <div className="hari-container">
      <div className={`relative overflow-hidden rounded-stage bg-pearl-2 ring-1 ring-hairline [transform:translateZ(0)] ${tall ? "h-[620px]" : "h-[420px]"}`}>
        {children}
      </div>
    </div>
  );
}

function SideRailDemo(): ReactNode {
  const id = useChapterCycle();
  return (
    <PinnedFrame>
      <SideRail preview={id} />
      <p className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-small text-ink-3">The highlight follows the section on screen.</p>
    </PinnedFrame>
  );
}

function TimeRailDemo(): ReactNode {
  const id = useChapterCycle();
  return (
    <PinnedFrame tall>
      <TimeRail preview={id} />
      <p className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-small text-ink-3">Wide screens only (1280px and up).</p>
    </PinnedFrame>
  );
}

/** Page-wide pieces (they listen to the whole page), so each has its own on/off. */
function GlobalToggle({ label, children }: { label: string; children: ReactNode }): ReactNode {
  const [on, setOn] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOn((v) => !v)}
        aria-pressed={on}
        className="hari-press rounded-chip px-3 py-1.5 text-small text-ink ring-1 ring-hairline hover:bg-ink/5"
      >
        {on ? "Turn off" : "Turn on"} {label}
      </button>
      {on ? children : null}
    </>
  );
}

function ButtonRow({ hint, toggle }: { hint: string; toggle: ReactNode }): ReactNode {
  return (
    <div className="hari-container flex flex-wrap items-center gap-4">
      {toggle}
      <Button href="#detail-send" icon={<ArrowRight />}>
        Download for Windows
      </Button>
      <Button href="#detail-send" variant="secondary" icon={<ArrowRight />}>
        Get the Android app
      </Button>
      <p className="text-small text-ink-3">{hint}</p>
    </div>
  );
}

/** Every rebuilt Android screen, one per dark card. */
const PhoneScreens = ({ motion }: { motion: "still" | "moment" }): ReactNode => (
  <div className="grid gap-4 md:grid-cols-3">
    {(Object.keys(PHONE_SCREENS) as PhoneScreenId[]).map((id) => {
      const { label, Screen } = PHONE_SCREENS[id];
      return (
        <FocusTile key={id} title={label} line={id} place="top" tone="dark">
          <PhoneStage motion={motion} fit={0.66} top={112}>
            <Screen />
          </PhoneStage>
        </FocusTile>
      );
    })}
  </div>
);

const intro = (variant: "big" | "duo"): ReactNode => (
  <div className="hari-container">
    <SectionIntro variant={variant} tag={ONE_WINDOW.tag} title={variant === "duo" ? ONE_WINDOW.duo.title : ONE_WINDOW.title} sub={ONE_WINDOW.sub} line={ONE_WINDOW.duo.line} />
  </div>
);

export const GALLERY: GalleryGroup[] = [
  {
    id: "premium",
    title: "Premium reference",
    entries: [
      {
        id: "strip-tray",
        term: "Premium reference: the glass tray (liquid glass bar)",
        plain: "The look we measure premium against. Grey text instead of black, logos in one muted tone, light from above (a white top rim, a darker bottom edge), a faint ring instead of a border, a soft shadow that sits under it, and logos fading at both ends. Recipe in DESIGN.md, What reads as premium.",
        params: { strip: "tray" },
        render: () => <ProviderMarquee />,
      },
      {
        id: "premium-cards",
        term: "Premium cards (lit sheet), settled",
        plain: "Cards and the FAQ get the tray recipe: white to a cool off-white, a white top rim, a faint ring, a shadow that sits underneath.",
        params: { pcards: "on" },
        render: () => <ManyAgentsSection />,
      },
      {
        id: "premium-faq",
        term: "Premium cards: the FAQ as one lit card",
        plain: "The questions sit in one lit card, hairlines only between rows.",
        params: { pcards: "on" },
        render: () => <Faq />,
      },
      {
        id: "premium-tabs",
        term: "Premium tabs (sunken track, lit pill), settled",
        plain: "The tab bar's track sinks in: shade from the top, a light bottom edge, a faint ring. The lit pill sits on it.",
        params: { ptabs: "on" },
        render: (r) => <HeroSection release={r} />,
      },
      {
        id: "premium-text",
        term: "Soft text (no near-black), settled",
        plain: "Headings and body one step softer: ink #2b2e35, body #686d76. Still above 4.5:1.",
        params: { ptext: "on" },
        render: () => <ManyAgentsSection />,
      },
      {
        id: "premium-band",
        term: "Lit band (light from above), retired",
        plain: "The agents band brightens toward the top, with no lines.",
        params: { pband: "on" },
        render: () => <ProviderMarquee />,
        off: true,
      },
      {
        id: "premium-visuals",
        term: "Soft visual text, settled",
        plain: "The rebuilt Hari screens use a cool dark grey instead of the app's #141414.",
        params: { pvis: "on" },
        render: () => <ManyAgentsSection />,
      },
      {
        id: "readable-zoom",
        term: "Bigger crop (zoomed crop), retired",
        off: true,
        plain: "Each card shows less of the window, so its text is drawn at 72% or more of its real size instead of about 66%. Centred on the part that matters.",
        params: { vzoom: "on" },
        render: () => <ManyAgentsSection />,
      },
      {
        id: "readable-track",
        term: "Wider letters at small sizes (tracking)",
        plain: "Text inside the rebuilt screens gets a little more space between letters: +0.012em, +0.02em for light text on dark.",
        params: { vtrack: "on" },
        render: () => <ManyAgentsSection />,
      },
      {
        id: "readable-scrim",
        term: "Text backing over the wallpaper (scrim), retired",
        off: true,
        plain: "The glass panels inside the screens get more opaque, so less wallpaper shows through behind text. Strongest on the dark page.",
        params: { vscrim: "on" },
        render: () => <ManyAgentsSection />,
      },
    ],
  },
  {
    id: "tone",
    title: "Page colour",
    entries: [
      {
        id: "tone-light",
        term: "Light theme (pearl canvas)",
        plain: "A cool off-white page; the product sits on dark stages and cards.",
        params: { page: "current" },
        render: () => <ManyAgentsSection />,
      },
      {
        id: "tone-dark",
        term: "Dark theme (tinted near-black with glow)",
        plain: "Blue-black page, a soft peacock glow from the top of each section, cards lit from above.",
        params: { page: "dark" },
        dark: true,
        render: () => <ManyAgentsSection />,
      },
    ],
  },
  {
    id: "headings",
    title: "Section headings",
    entries: [
      {
        id: "heading-big",
        term: "Eyebrow + display title (kicker heading)",
        plain: "A small tag above a large title and a grey line under it.",
        off: true,
        params: { heading: "big" },
        render: () => intro("big"),
      },
      {
        id: "heading-duo",
        term: "Two-tone headline (split-weight heading)",
        plain: "The title in ink, the answer in grey, in one sentence.",
        params: { heading: "duo" },
        render: () => intro("duo"),
      },
      {
        id: "headline-copy",
        term: "Hero headline options (copy variants)",
        plain: "The three hero lines we compared.",
        render: () => (
          <div className="hari-container space-y-6">
            {(Object.keys(HERO.titles) as (keyof typeof HERO.titles)[]).map((k) => (
              <div key={k}>
                <p className="font-code text-micro text-ink-3">headline={k}</p>
                <Heading as="p" size="title">
                  {HERO.titles[k]}
                </Heading>
              </div>
            ))}
          </div>
        ),
      },
    ],
  },
  {
    id: "grids",
    title: "Card grids",
    entries: [
      {
        id: "grid-uniform",
        term: "Uniform grid (bento grid)",
        plain: "Every card the same size, in even rows.",
        params: { pattern: "grid", cards: "current" },
        render: () => <OneWindowSection />,
      },
      {
        id: "grid-wide",
        term: "Asymmetric bento (1 wide + pairs)",
        plain: "One wide card leads, then the rest in pairs.",
        off: true,
        params: { pattern: "wide", cards: "current" },
        render: () => <OneWindowSection />,
      },
    ],
  },
  {
    id: "cards",
    title: "Card styles",
    entries: [
      {
        id: "cards-current",
        term: "Live demo cards (rebuilt UI loops)",
        plain: "Each card plays a small rebuilt piece of Hari in a loop.",
        off: true,
        params: { cards: "current" },
        render: () => <OneWindowSection />,
      },
      {
        id: "cards-harness-first",
        term: "Zoom-to-focus crop (Round 1, the pick)",
        plain: "The real Hari screen, zoomed onto the part the card is about.",
        off: true,
        params: { cards: "harness", cardsv: "first", hxmotion: "still" },
        render: () => <OneWindowSection />,
      },
      {
        id: "cards-harness-new",
        term: "Centred crop with even framing (Round 2)",
        plain: "The real screen shown more evenly; narrow cards centre the main part.",
        params: { cards: "harness", cardsv: "new", hxmotion: "still" },
        render: () => <OneWindowSection />,
      },
      {
        id: "cards-harness-r3",
        term: "Two-line captions, margin-only edge fade (Round 3)",
        plain: "The whole feature area stays visible; only the outer margin fades, and each caption fits in two lines.",
        params: { cards: "harness", cardsv: "r3", hxmotion: "still" },
        render: () => <OneWindowSection />,
      },
      {
        id: "cards-moment",
        term: "Scroll-triggered staggered entrance, with hover replay",
        plain: "When a card comes into view its parts arrive one after another; hovering plays it again.",
        params: { cards: "harness", cardsv: "first", hxmotion: "moment" },
        render: () => <OneWindowSection />,
      },
      {
        id: "cards-glide",
        term: "Slow pan (Ken Burns)",
        plain: "The screen drifts slowly inside the card. Best with one card per row.",
        off: true,
        params: { cards: "harness", cardsv: "first", hxmotion: "glide" },
        render: () => <OneWindowSection />,
      },
      {
        id: "cards-plain",
        term: "No spotlight (plain crop)",
        plain: "The window as it is, nothing dimmed. The page uses this one.",
        params: { cards: "harness", cardsv: "first", hxspot: "plain" },
        render: () => <OneWindowSection />,
      },
      {
        id: "cards-spot",
        term: "Spotlight (dim the rest, highlight one part)",
        plain: "Everything except the feature fades back.",
        params: { cards: "harness", cardsv: "first", hxspot: "spot" },
        render: () => <OneWindowSection />,
      },
      {
        id: "cards-fade-v1",
        term: "Edge fade, Version 1 (long gradient mask)",
        plain: "The first fade: the window fades over the last third of the card's side and from the middle down.",
        off: true,
        params: { cards: "harness", cardsv: "first", fade: "v1" },
        render: () => <OneWindowSection />,
      },
      {
        id: "cards-fade-v2",
        term: "Edge fade, Version 2 (short gradient mask)",
        plain: "A shorter fade at the far edges only, ending just above the caption, so more of the window shows.",
        params: { cards: "harness", cardsv: "first", fade: "v2" },
        render: () => <OneWindowSection />,
      },
      {
        id: "light-cards-white",
        term: "Light cards: white (elevation)",
        plain: "Light mode only: white cards with a soft shadow that lift off the page. Grain off.",
        params: { cards: "harness", cardsv: "first", lcards: "white", lwall: "bright" },
        render: () => <OneWindowSection />,
      },
      {
        id: "light-cards-mist",
        term: "Light cards: peacock mist (tinted wash)",
        plain: "Light mode only: near-white cards with a faint teal wash from the top corner. Retired: the page keeps white cards.",
        off: true,
        params: { cards: "harness", cardsv: "first", lcards: "mist", lwall: "bright" },
        render: () => <OneWindowSection />,
      },
      {
        id: "light-cards-glow",
        term: "Light cards: wallpaper glow (colour bloom)",
        plain: "Light mode only: white cards with soft pink and teal light blooming behind the window. Retired: too busy across every card.",
        off: true,
        params: { cards: "harness", cardsv: "first", lcards: "glow", lwall: "bright" },
        render: () => <OneWindowSection />,
      },
      {
        id: "light-walls-app",
        term: "Light cards: grey, walls as the app (washed)",
        plain: "Light mode: grey cards, and the windows keep their night wallpapers at half strength, which reads grey-blue. Retired.",
        off: true,
        params: { cards: "harness", cardsv: "first", lcards: "grey", lwall: "app" },
        render: () => <OneWindowSection />,
      },
      {
        id: "cards-hx-grain",
        term: "Grain over product cards (noise overlay)",
        plain: "A faint film grain over the Harness cards and the phone cards, for a printed, less digital feel.",
        params: { cards: "harness", cardsv: "first", hxgrain: "1" },
        render: () => <OneWindowSection />,
      },
      {
        id: "cards-no-grain",
        term: "Product cards without grain",
        plain: "The Harness cards with no film grain: flat digital colour.",
        off: true,
        params: { cards: "harness", cardsv: "first", hxgrain: "0" },
        render: () => <OneWindowSection />,
      },
      {
        id: "cards-visual",
        term: "Illustrated feature cards (flat)",
        plain: "A drawn, simplified picture of the feature on a plain card.",
        off: true,
        params: { cards: "visual", vbg: "flat" },
        render: () => <OneWindowSection />,
      },
      {
        id: "cards-visual-glow",
        term: "Dot grid with glow (patterned backdrop)",
        plain: "A faint dot pattern and a coloured glow behind the picture.",
        off: true,
        params: { cards: "visual", vbg: "glow" },
        render: () => <OneWindowSection />,
      },
      {
        id: "cards-visual-grain",
        term: "Grain texture (noise overlay)",
        plain: "A fine film grain over a soft gradient.",
        off: true,
        params: { cards: "visual", vbg: "grain" },
        render: () => <OneWindowSection />,
      },
    ],
  },
  {
    id: "heroes",
    title: "Hero",
    entries: [
      {
        id: "navbar-wide",
        term: "Full-width floating navbar (1240px)",
        plain: "The first navbar: as wide as the page content, 56px tall. The page now uses a 960px bar, so it floats on a laptop instead of reaching both edges.",
        off: true,
        render: () => <Navbar version="0.16.0" wide inline />,
      },
      {
        id: "hero-bg-rays",
        term: "Hero background: peacock rays (light rays shader)",
        plain: "Light falling from the top in peacock: glowing beams in dark, soft ink beams with a teal glow in light. Retired: the page keeps the wallpaper with rays.",
        off: true,
        params: { lhero: "rays" },
        render: (r) => <HeroSection release={r} />,
      },
      {
        id: "hero-bg-both",
        term: "Hero background: wallpaper with rays (layered)",
        plain: "The blurred wallpaper with the peacock rays falling over it.",
        params: { lhero: "both" },
        render: (r) => <HeroSection release={r} />,
      },
      {
        id: "hero-bg-both-peacock",
        term: "Hero background: wallpaper with peacock rays in light mode",
        plain: "The layered hero, with the earlier teal ink rays on the light page. Retired: the page keeps the warm rays.",
        off: true,
        params: { lhero: "both", lrays: "peacock" },
        render: (r) => <HeroSection release={r} />,
      },
      {
        id: "hero-bg-both-deep",
        term: "Hero background: stronger warm rays in light mode",
        plain: "The layered hero, with the warm rays darker and stronger so they read as beams, not a haze. Retired: the page keeps the warm rays.",
        off: true,
        params: { lhero: "both", lrays: "deep" },
        render: (r) => <HeroSection release={r} />,
      },
      {
        id: "light-hero-glow",
        term: "Light hero: peacock glow with side spots (radial gradients)",
        plain: "Light mode only: soft teal light from the top, with faint blue and pink spots at the sides. Retired: the spots read as stray dots.",
        off: true,
        params: { lhero: "glow", lwall: "bright" },
        render: (r) => <HeroSection release={r} />,
      },
      {
        id: "light-hero-wall",
        term: "Hero background: wallpaper wash (blurred image)",
        plain: "Hari's own wallpaper, blurred and faded behind the headline: misty dawn in light, moon lake in dark. Retired: the page keeps the wallpaper with rays.",
        off: true,
        params: { lhero: "wall", lwall: "bright" },
        render: (r) => <HeroSection release={r} />,
      },
      {
        id: "light-hero-plain",
        term: "Hero background: plain canvas (no backdrop)",
        plain: "The headline on the bare page colour, no wallpaper and no rays. Retired.",
        off: true,
        params: { lhero: "plain" },
        render: (r) => <HeroSection release={r} />,
      },
      {
        id: "hero-bg-both-off",
        term: "Hero background: wallpaper, no rays in light mode",
        plain: "The layered hero with the light-mode rays switched off. Retired: the page keeps the warm rays.",
        off: true,
        params: { lhero: "both", lrays: "off" },
        render: (r) => <HeroSection release={r} />,
      },
      {
        id: "hero-visual-font-geist",
        term: "Visual font: Geist (product UI typeface)",
        plain: "The product windows in Geist instead of Inter. Retired: the page uses Inter, like the app.",
        off: true,
        render: (r) => (
          <div data-uifont="geist">
            <HeroSection release={r} />
          </div>
        ),
      },
      {
        id: "hero-page-font-inter-text",
        term: "Page font: Hanken headings, Inter text (type pairing)",
        plain: "Headings stay in Hanken Grotesk; sub-lines, body and buttons switch to Inter.",
        off: true,
        params: { pagefont: "inter-text" },
        render: (r) => (
          <div data-pagefont="inter-text">
            <HeroSection release={r} />
          </div>
        ),
      },
      {
        id: "hero-page-font-inter",
        term: "Page font: Inter everywhere (single typeface)",
        plain: "Headings and text both in Inter, the same face as the product windows.",
        off: true,
        params: { pagefont: "inter" },
        render: (r) => (
          <div data-pagefont="inter">
            <HeroSection release={r} />
          </div>
        ),
      },
      {
        id: "hero-tour",
        term: "Guided product tour (sequenced demo)",
        plain: "The sidebar steps through the views on its own; the phone follows.",
        params: { hero: "tour" },
        render: (r) => <HeroSection release={r} />,
      },
      {
        id: "hero-size-86",
        term: "Hero headline at 86px (large display)",
        plain: "The first hero size: the headline at full display size, about 86px on a laptop. The page now uses 68px.",
        off: true,
        params: { herosize: "h86" },
        render: (r) => <HeroSection release={r} />,
      },
      {
        id: "hero-headline-agents",
        term: "Hero headline: All your agents",
        plain: "The other headline tried in the panel. The page uses the List headline.",
        off: true,
        params: { headline: "agents" },
        render: (r) => <HeroSection release={r} />,
      },
      {
        id: "hero-compare",
        term: "Before / after split (without vs with)",
        plain: "A pile of separate windows next to the same work in one Hari window.",
        params: { hero: "compare" },
        render: (r) => <HeroSection release={r} />,
      },
      {
        id: "hero-harness",
        term: "Full product view with tab bar (interactive product tour)",
        plain: "The whole rebuilt app at full size; tabs underneath switch between every view.",
        params: { hero: "harness" },
        render: (r) => <HeroSection release={r} />,
      },
      {
        id: "hero-rays-beams",
        term: "Volumetric light rays (WebGL shader background)",
        plain: "Soft beams falling from the top centre behind the hero headline, in peacock teal. Dark page only (React Bits Light Rays). On the page now.",
        params: { hero: "harness" },
        dark: true,
        render: (r) => <HeroSection release={r} />,
      },
      {
        id: "hero-rays-side",
        term: "Corner light shafts (WebGL shader background)",
        plain: "Shafts of light from the top-right corner, blending teal into blue. Dark page only (React Bits Side Rays).",
        params: { hero: "harness" },
        dark: true,
        off: true,
        render: (r) => <HeroSection release={r} rays="side" />,
      },
      {
        id: "hero-harness-plain-frame",
        term: "Hero window without a bezel (plain rounded stage)",
        plain: "The earlier hero frame: the app window alone, rounder (28px corners), no frosted rim.",
        off: true,
        params: { hero: "harness", heroframe: "plain" },
        render: (r) => <HeroSection release={r} />,
      },
      {
        id: "hero-layers",
        term: "Exploded view (scroll-driven layers)",
        plain: "On scroll the window splits into floating layers, then comes back together.",
        params: { hero: "layers" },
        render: (r) => <HeroSection release={r} />,
      },
      {
        id: "hero-stickers",
        term: "Scattered stickers (decals)",
        plain: "Tilted app icons around the hero edges.",
        off: true,
        params: { hero: "tour", stickers: "1" },
        render: (r) => <HeroSection release={r} />,
      },
      {
        id: "hero-props",
        term: "Parallax props (objects with depth)",
        plain: "Real-looking objects at the edges that move at a different speed on scroll.",
        off: true,
        params: { hero: "tour", props: "1" },
        render: (r) => <HeroSection release={r} />,
      },
      {
        id: "hero-composer",
        term: "Prompt-chip hero (interactive command input)",
        plain: "A composer with prompts; clicking one types it and jumps to that feature.",
        off: true,
        render: () => (
          <div className="hari-container">
            <ComposerHero />
          </div>
        ),
      },
    ],
  },
  {
    id: "bands",
    title: "Dark bands",
    entries: [
      {
        id: "cta-size-hero",
        term: "Closing headline at hero size (display)",
        plain: "The first closing band: the headline as big as the old hero, about 86px. The page now uses 54px.",
        off: true,
        params: { ctasize: "cta-hero" },
        render: (r) => <FreeSection release={r} />,
      },
      {
        id: "band-aurora",
        term: "Aurora gradient band",
        plain: "A dark band with slow, soft colour light behind the text. Retired: the band now reuses the hero background.",
        off: true,
        params: { free: "aurora" },
        render: (r) => <FreeSection release={r} />,
      },
      {
        id: "band-wallpaper",
        term: "Wallpaper band (photo backdrop)",
        plain: "A Hari wallpaper behind the band, darkened for reading.",
        off: true,
        params: { free: "wallpaper" },
        render: (r) => <FreeSection release={r} />,
      },
      {
        id: "band-curved",
        term: "Curved section edge (SVG divider)",
        plain: "The light page lifts over the dark band in a wide curve, top and bottom.",
        params: { free: "aurora" },
        off: true,
        render: (r) => (
          <div className="relative">
            <FreeSection release={r} />
            <CurvedEdge edge="top" />
            <CurvedEdge edge="bottom" />
          </div>
        ),
      },
      {
        id: "band-hero",
        term: "Closing band: the hero background again (bookend)",
        plain: "The download band reuses the hero's blurred wallpaper and warm rays, so the page ends the way it began.",
        params: { free: "hero" },
        render: (r) => <FreeSection release={r} />,
      },
    ],
  },
  {
    id: "layouts",
    title: "Feature layouts",
    entries: [
      {
        id: "layout-chapters",
        term: "Chapters (stage + bento per chapter)",
        plain: "Each chapter: a title, one big product stage, then its cards.",
        params: { bento: "light" },
        off: true,
        render: () => <ChaptersLayout tone="light" />,
      },
      {
        id: "layout-wall",
        term: "Bento wall (single masonry grid)",
        plain: "Every feature card in one big grid of mixed sizes.",
        off: true,
        render: () => <WallLayout tone="light" />,
      },
      {
        id: "layout-tray",
        term: "Framed tray (dark container bento)",
        plain: "All cards inside one dark rounded tray, like a device.",
        params: { bento: "tray" },
        off: true,
        render: () => <WallLayout tone="tray" />,
      },
      {
        id: "layout-tabs",
        term: "Tabbed explorer (segmented control + stage)",
        plain: "Tabs pick a chapter; one stage and its cards below.",
        off: true,
        render: () => <TabsLayout tone="light" />,
      },
      {
        id: "layout-overview",
        term: "Expanding cards (accordion gallery)",
        plain: "Narrow tinted strips; the open one widens and plays its demo.",
        off: true,
        render: () => <ExpandingOverview />,
      },
      {
        id: "layout-list-preview",
        term: "List with live preview (master–detail)",
        plain: "A list on the left; the picked row plays on the right.",
        off: true,
        render: () => <SmallThings />,
      },
      {
        id: "layout-numbers",
        term: "Stat tiles (numbers tray)",
        plain: "Real numbers in a dark tray.",
        off: true,
        render: () => <NumbersTray />,
      },
      {
        id: "layout-works-with",
        term: "Integration grid (logo clusters)",
        plain: "Four columns, each a small group of logos.",
        off: true,
        render: () => <WorksWith />,
      },
      {
        id: "layout-marquee",
        term: "Agents strip: floating ticker (logo marquee)",
        plain: "One row of logos under a centred title, on a soft grey band that runs edge to edge with no borders.",
        params: { strip: "float" },
        render: () => <ProviderMarquee />,
      },
      {
        id: "strip-side",
        term: "Agents strip: label on the left, logos beside it, on a full-width band (logo bar)",
        plain: "A soft full-width band, no borders: Works with your subscriptions on the left, the logos moving to the right and fading at both ends.",
        off: true,
        params: { strip: "side" },
        render: () => <ProviderMarquee />,
      },
      {
        id: "strip-card",
        term: "Agents strip: white card (bento card)",
        plain: "The logos inside the same white card as the bento tiles, fading at the card's edges.",
        off: true,
        params: { strip: "card" },
        render: () => <ProviderMarquee />,
      },
      {
        id: "strip-picker",
        term: "Agents strip: the app's agent picker (segmented control)",
        plain: "Every mark in one glass pill; a fill glides from agent to agent with its name below. A click picks one and stops it.",
        off: true,
        params: { strip: "picker" },
        render: () => <ProviderMarquee />,
      },
      {
        id: "strip-grid",
        term: "Agents strip: every logo, still, with the count (static logo grid)",
        plain: "All 13 logos visible at once, no motion, under the count. Moving rows tend to be skipped like ads.",
        off: true,
        params: { strip: "grid" },
        render: () => <ProviderMarquee />,
      },
      {
        id: "strip-cta",
        term: "Agents strip: in the hero, under the downloads (above the fold)",
        plain: "The marks and four names right under the download buttons, inside the first screen.",
        off: true,
        params: { strip: "cta" },
        render: (r) => <HeroSection release={r} />,
      },
      {
        id: "layout-faq",
        term: "FAQ accordion",
        plain: "Questions that open one at a time.",
        render: () => <Faq />,
      },
    ],
  },
  {
    id: "looks",
    title: "Navigation looks",
    entries: [
      {
        id: "look-side-rail",
        term: "Sticky side rail (scroll-spy navigation)",
        plain: "Hari's own sidebar as the page menu; the highlight follows the section on screen.",
        off: true,
        render: () => <SideRailDemo />,
      },
      {
        id: "look-time-rail",
        term: "Timeline ruler (scroll-spy time scale)",
        plain: "An hour scale down the left edge; the marker moves to the time of the section on screen.",
        off: true,
        render: () => <TimeRailDemo />,
      },
      {
        id: "look-dock",
        term: "Dock-in ghosts (scroll-driven fly-in)",
        plain: "Outlines of separate apps float behind the hero and fly away on scroll.",
        off: true,
        render: () => (
          <PinnedFrame tall>
            <DockGhosts />
            <p className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-small text-ink-3">Scroll past to see them fly in.</p>
          </PinnedFrame>
        ),
      },
    ],
  },
  {
    id: "details",
    title: "Playful details",
    entries: [
      {
        id: "detail-notes",
        term: "Hand-drawn annotations (sketch notes)",
        plain: "Handwritten notes with arrows that draw themselves, in the Whiteboard's style.",
        off: true,
        render: () => (
          <div className="hari-container flex flex-wrap items-start gap-16 py-8">
            <Annotation arrow="down-right" rotate={-6}>
              4 agents, 1 window
            </Annotation>
            <Annotation arrow="down-left" tone="peacock" rotate={-4}>
              your phone approves this
            </Annotation>
            <Annotation arrow="right" rotate={3}>
              free, forever
            </Annotation>
          </div>
        ),
      },
      {
        id: "detail-mascot",
        term: "Mascot (idle animation)",
        plain: "The peacock bobs, fans its tail when clicked and falls asleep when left alone.",
        off: true,
        render: () => (
          <div className="hari-container">
            <PeacockMascot className="size-28 cursor-pointer" />
          </div>
        ),
      },
      {
        id: "detail-send",
        term: "Send micro-interaction (button feedback)",
        plain: "Clicking a button sends it like the composer: the icon flies out and comes back.",
        off: true,
        render: () => <ButtonRow hint="Then click a button: the icon flies out and the label changes." toggle={<GlobalToggle label="send click"><SendClick /></GlobalToggle>} />,
      },
      {
        id: "detail-cursor",
        term: "Custom cursor (pointer follower)",
        plain: "A small Hari feather follows the pointer over the hero and the buttons.",
        off: true,
        render: () => <ButtonRow hint="Then hover the buttons." toggle={<GlobalToggle label="feather cursor"><FeatherCursor /></GlobalToggle>} />,
      },
    ],
  },
  {
    id: "more",
    title: "New sections (Sections = With new)",
    entries: [
      {
        id: "more-thread",
        term: "Harness bento with a changes link (five cropped windows)",
        plain: "\"Never lose the thread\", after Many agents: overview, tasks, improve prompt, queue, visual answers. The button opens the changelog at that group.",
        params: { more: "full", hxmotion: "moment" },
        render: () => <ThreadSection />,
      },
      {
        id: "more-cost",
        term: "Harness bento with a changes link (five cropped windows)",
        plain: "\"See the cost\", after Phone: usage, several accounts, context, processes, debug trace.",
        params: { more: "full", hxmotion: "moment" },
        render: () => <CostSection />,
      },
      {
        id: "more-desk",
        term: "Tabbed bento, panels crossfade in place (stacked grid cell)",
        plain: "Three tabs in one section: Ship the code, Make it yours, and a plain list of everything else. The tab lives in the link, so /#make-it-yours opens it.",
        params: { more: "full", hxmotion: "moment" },
        render: () => <DeskTabs />,
      },
    ],
  },
  {
    id: "phone",
    title: "Phone",
    entries: [
      {
        id: "phone-section",
        term: "Swipe row of portrait cards (horizontal scroll snap carousel)",
        plain: "The page uses this one: five tall cards in a row that runs to the screen edges; swipe, or use the arrows. Each phone shows almost whole, caption at the bottom.",
        params: { hxmotion: "moment", phlayout: "tall" },
        render: () => <PhoneSection />,
      },
      {
        id: "phone-dark-always",
        term: "Phone always dark (fixed colour scheme)",
        plain: "The phones stay in the app's dark colours even on the light page. The page now follows the page theme. Retired: the phone follows the page theme.",
        off: true,
        params: { hxmotion: "moment", phlayout: "tall", phscheme: "dark" },
        render: () => <PhoneSection />,
      },
      {
        id: "phone-caption-top",
        term: "Caption on top, phone rising from the edge (device-frame bento)",
        plain: "The first phone cards: the caption on top and the phone rising from the card bottom. The page now puts the caption at the bottom, like the other cards.",
        off: true,
        params: { hxmotion: "moment", phcap: "top" },
        render: () => <PhoneSection />,
      },
      {
        id: "phone-layout-bento",
        term: "Device-frame bento, caption at the bottom, retired",
        plain: "Five cards, 3 then 2, the same grid as the Harness cards. One per row on phones.",
        off: true,
        params: { hxmotion: "moment", phlayout: "bento" },
        render: () => <PhoneSection />,
      },
      {
        id: "phone-layout-switcher",
        term: "One phone, five screens (list + preview)",
        plain: "A list of the five features beside one large phone; the phone swaps screens as the list moves on, or when you pick a row.",
        off: true,
        params: { hxmotion: "moment", phlayout: "switcher" },
        render: () => <PhoneSection />,
      },
      {
        id: "phone-layout-stack",
        term: "Stacking cards (sticky scroll stack)",
        plain: "Full-width cards, words left and phone right, that stick near the top and stack over each other as you scroll.",
        off: true,
        params: { hxmotion: "moment", phlayout: "stack" },
        render: () => <PhoneSection />,
      },
      {
        id: "phone-glow",
        term: "Glow under the phone (radial gradient backlight)",
        plain: "On the dark page, a soft blue glow from the card bottom, made to light a phone rising from the edge. Off now, so the phone cards match the others. Shows when the system theme is dark.",
        off: true,
        params: { hxmotion: "moment", phlayout: "tall" },
        render: () => <PhoneSection stage="glow" />,
      },
      {
        id: "phone-section-dark-stage",
        term: "Dark inner stage (always-dark card)",
        plain: "The first look: every phone card stays dark, even on the light page.",
        params: { hxmotion: "moment" },
        render: () => <PhoneSection stage="dark" />,
      },
      {
        id: "phone-wall-garden",
        term: "Phone wallpaper: Radha Krishna garden (photo wallpaper)",
        plain: "The first phone wallpaper: one lightly softened garden photo behind every phone, with a green accent.",
        off: true,
        params: { hxmotion: "moment", phwall: "garden" },
        render: () => <PhoneSection />,
      },
      {
        id: "phone-wall-feather",
        term: "Phone wallpaper: Mor pankh (photo wallpaper)",
        plain: "The phone screens over the peacock-feather photo, with a violet accent.",
        off: true,
        params: { hxmotion: "moment", phwall: "feather" },
        render: () => <PhoneSection />,
      },
      {
        id: "phone-wall-mix",
        term: "Phone wallpaper: Mix (one wallpaper per card)",
        plain: "Every card its own wallpaper and accent. Dusk (violet), sunset (orange), mor pankh (violet), moon lake (blue), Radha Krishna garden (green).",
        off: true,
        params: { hxmotion: "moment", phwall: "mix" },
        render: () => <PhoneSection />,
      },
      {
        id: "phone-wall-desktop",
        term: "Phone wallpaper: Desktop (shared wallpapers, softened)",
        plain: "The page uses this one: five desktop wallpapers in five hues (dusk, sunset, moon lake, rain), blurred 6px, each setting the phone's accent.",
        params: { hxmotion: "moment", phwall: "desktop" },
        render: () => <PhoneSection />,
      },
      {
        id: "phone-grain",
        term: "Grain over phone cards (noise overlay)",
        plain: "The same faint grain as the Harness cards, over the phone cards.",
        params: { hxmotion: "moment", hxgrain: "1" },
        render: () => <PhoneSection />,
      },
      {
        id: "phone-no-grain",
        term: "Phone cards without grain",
        plain: "The phone cards with no film grain.",
        off: true,
        params: { hxmotion: "moment", hxgrain: "0" },
        render: () => <PhoneSection />,
      },
      {
        id: "phone-screens-still",
        term: "Rebuilt app screens (still)",
        plain: "Every phone screen, editable, with demo data only.",
        render: () => <PhoneScreens motion="still" />,
      },
      {
        id: "phone-screens-moment",
        term: "Rebuilt app screens (staggered entrance)",
        plain: "The same screens playing their one-time motion: the approval banner peeks in, a tile is pressed, bars fill.",
        render: () => <PhoneScreens motion="moment" />,
      },
      {
        id: "phone-hero-tab",
        term: "Phone tab in the product tour",
        plain: "The hero's Phone tab: the desktop Share view with the real phone beside it. Pick the Phone tab.",
        params: { hero: "harness" },
        render: (r) => <HeroSection release={r} />,
      },
    ],
  },
  {
    id: "changelog",
    title: "Changelog formats (/changelog)",
    entries: [
      {
        id: "changelog-timeline",
        term: "Timeline with a sticky side index (table of contents)",
        plain: "Months, then days down a hairline, one quiet row per feature. The index on the left shows where you are and jumps anywhere. On the page now.",
        render: () => <ChangelogPreview format="timeline" />,
      },
      {
        id: "changelog-features",
        term: "Grouped list by feature, with search (faceted view)",
        plain: "The same rows grouped under each feature (Focus mode, Share, …) inside six families; the side index lists the features. On the page now as the Features switch, with a search box above both views.",
        render: () => <ChangelogPreview format="features" />,
      },
      {
        id: "changelog-day",
        term: "Day reels (full-screen scroll snap)",
        plain: "One screen per day, up to four cards, with a tick rail of every day on the side.",
        render: () => <ChangelogPreview format="day" />,
      },
      {
        id: "changelog-feature",
        term: "One feature per reel",
        plain: "Each feature gets the whole screen and its running number.",
        render: () => <ChangelogPreview format="feature" />,
      },
      {
        id: "changelog-film",
        term: "Film strip (pinned horizontal scroll)",
        plain: "The page pins and scrolling moves a strip of day frames sideways, with sprocket holes and a tick rail.",
        dark: true,
        render: () => <ChangelogPreview format="film" />,
      },
      {
        id: "changelog-stories",
        term: "Stories (auto-advancing carousel)",
        plain: "Day bubbles above one tall card; it moves on every few seconds, with a pause button.",
        render: () => <ChangelogPreview format="stories" />,
      },
    ],
  },
];

/** The Hari page link that recreates an entry (with the variant panel on). */
export function recreateHref(params: Partial<Variants>): string {
  const q = new URLSearchParams({ variants: "1", ...(params as Record<string, string>) });
  return `/?${q.toString()}`;
}

