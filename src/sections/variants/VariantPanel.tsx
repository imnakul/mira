"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { useLenis } from "lenis/react";
import { useEffect, useState, type ReactNode } from "react";
import { cn, GlidingTabs } from "@/ui";
import { isRetired, resetVariants, setVariant, usePanelEnabled, useVariants, VARIANT_OPTIONS, type VariantKey, type Variants } from "./useVariant";

const LABELS: Record<VariantKey, string> = {
  page: "Page",
  heading: "Headings",
  pattern: "Grid",
  cards: "Cards",
  cardsv: "Version",
  hxmotion: "Motion",
  hxspot: "Focus",
  vbg: "Visual bg",
  hxgrain: "Grain",
  fade: "Fade",
  phwall: "Phone wall",
  phlayout: "Phone layout",
  phcap: "Phone caption",
  hero: "Hero",
  heroframe: "Hero frame",
  bento: "Bento",
  headline: "Headline",
  herosize: "Hero size",
  ctasize: "CTA size",
  free: "Dark bands",
  stickers: "Stickers",
  props: "Props",
  more: "Sections",
  uifont: "Visual font",
  pagefont: "Page font",
  strip: "Agents strip",
  wheel: "Wheel feel",
  perf: "Speed",
  pcards: "Premium cards",
  ptabs: "Premium tabs",
  ptext: "Soft text",
  pband: "Lit band",
  pvis: "Soft visual text",
  vzoom: "Bigger crop",
  vtrack: "Wider letters",
  vscrim: "Text backing",
  lcards: "Light cards",
  lhero: "Hero background",
  lwall: "Light walls",
  lrays: "Light-mode rays",
  phscheme: "Phone colours",
};

/**
 * Wheel feel (temporary): Lenis reads its options on every wheel event, so this applies live.
 * Lenis lets a duration win over lerp, so Quick clears the 1.15 s curve and uses lerp 0.2;
 * Smooth restores the curve set in SmoothProviders.
 */
type LenisInstance = NonNullable<ReturnType<typeof useLenis>>;
const smoothCurve = new WeakMap<LenisInstance, { duration?: number; easing?: (t: number) => number }>();
function applyWheel(lenis: LenisInstance, wheel: Variants["wheel"]): void {
  if (!smoothCurve.has(lenis)) smoothCurve.set(lenis, { duration: lenis.options.duration, easing: lenis.options.easing });
  const curve = smoothCurve.get(lenis);
  lenis.options.smoothWheel = wheel !== "native";
  lenis.options.duration = wheel === "quick" ? undefined : curve?.duration;
  lenis.options.easing = wheel === "quick" ? undefined : curve?.easing;
  lenis.options.lerp = wheel === "quick" ? 0.2 : 0.095;
}

const OPTION_LABELS: Record<string, string> = {
  picker: "Picker",
  smooth: "Smooth (now)",
  quick: "Quicker glide",
  native: "Native",
  standard: "Standard (now)",
  lean: "Lean",
  cta: "In hero",
  float: "Floating",
  bento: "Bento",
  tall: "Swipe row",
  switcher: "One phone",
  stack: "Stack",
  bottom: "Bottom",
  top: "Top",
  mix: "Mix",
  h86: "86px (now)",
  h68: "68px",
  "cta-hero": "Hero size (now)",
  "cta-title": "54px",
  auto: "Auto",
  current: "Current",
  now: "Current",
  full: "With new",
  geist: "Geist",
  inter: "Inter",
  dark: "Dark",
  big: "Big + tag",
  duo: "Two-tone",
  wide: "1 wide + pairs",
  harness: "Harness",
  visual: "Visual",
  tour: "Tour",
  rows: "Rows",
  grid: "Grid",
  compare: "Without / With",
  layers: "Layers",
  chapters: "Chapters",
  wall: "Wall",
  off: "Off",
  on: "On",
  peacock: "Peacock",
  warm: "Warm",
  deep: "Warm, stronger",
  both: "Both",
  tabs: "Tabs",
  dock: "Dock",
  window: "Window",
  light: "Light",
  tray: "Tray",
  side: "Side label",
  curve: "Curve",
  straight: "Straight",
  agents: "All your agents",
  allin: "All in one",
  list: "List",
  aurora: "Aurora",
  wallpaper: "Wallpaper",
  new: "Round 2",
  first: "Round 1",
  r3: "Round 3",
  still: "Still",
  moment: "One motion",
  glide: "Glide",
  plain: "Plain",
  frost: "Frosted",
  spot: "Highlight",
  flat: "Flat",
  glow: "Dots + glow",
  grain: "Grain",
  v1: "Version 1",
  v2: "Version 2",
  desktop: "Desktop",
  garden: "Radha Krishna",
  feather: "Mor pankh",
  "1": "On",
  "0": "Off",
};

/**
 * Only the open questions. Settled rows are fixed and their other options live in the gallery:
 * Page follows the system theme, Headings two-tone, Cards Harness (grid, one motion, grain on,
 * fade version 2), Hero harness with the frosted frame, Bento light, Dark bands aurora,
 * Focus plain, stickers and props off.
 */
const OPEN: readonly VariantKey[] = ["vzoom", "vtrack", "vscrim", "page", "more", "pcards", "ptabs", "ptext", "pband", "pvis", "wheel", "perf", "phlayout"];

/** A row shows only while it still has a choice (two or more options not retired). */
function hasChoice(k: VariantKey): boolean {
  return VARIANT_OPTIONS[k].filter((id) => !isRetired(k, id)).length > 1;
}

function Row<K extends VariantKey>({ k, value }: { k: K; value: Variants[K] }): ReactNode {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="w-16 shrink-0 text-ui-xs text-stage-ink-3">{LABELS[k]}</span>
      <GlidingTabs
        size="sm"
        tone="dark"
        ariaLabel={LABELS[k]}
        layoutId={`variant-${k}`}
        value={value}
        onChange={(next) => setVariant(k, next as Variants[K])}
        options={VARIANT_OPTIONS[k].filter((id) => !isRetired(k, id)).map((id) => ({ id, label: OPTION_LABELS[id] ?? id }))}
      />
    </div>
  );
}

/** Temporary panel to compare variants. Shows with ?variants=1. */
export function VariantPanel({ keys = OPEN }: { keys?: readonly VariantKey[] }): ReactNode {
  const enabled = usePanelEnabled();
  const variants = useVariants();
  const [open, setOpen] = useState(true);
  // Page colour applies even with the panel hidden. Auto follows the system theme (dark or light), live.
  useEffect(() => {
    const root = document.documentElement;
    const apply = (dark: boolean): void => {
      if (dark) root.dataset.page = "dark";
      else delete root.dataset.page;
    };
    if (variants.page !== "auto") {
      apply(variants.page === "dark");
      return;
    }
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (): void => apply(media.matches);
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [variants.page]);
  // Wheel feel and Speed (temporary, perf tests): Lenis reads its options on every wheel
  // event, so they apply live. Touch and reduced motion stay on native scrolling.
  const lenis = useLenis();
  useEffect(() => {
    if (lenis) applyWheel(lenis, variants.wheel);
  }, [lenis, variants.wheel]);
  useEffect(() => {
    document.documentElement.dataset.perf = variants.perf;
  }, [variants.perf]);
  // Premium looks (temporary): each one is a data attribute on <html>, styled in tokens.css.
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.pcards = variants.pcards;
    root.dataset.ptabs = variants.ptabs;
    root.dataset.ptext = variants.ptext;
    root.dataset.pband = variants.pband;
    root.dataset.pvis = variants.pvis;
    // Readable visuals (temporary): wider letters and text backing inside the rebuilt screens.
    root.dataset.vtrack = variants.vtrack;
    root.dataset.vscrim = variants.vscrim;
  }, [variants.pcards, variants.ptabs, variants.ptext, variants.pband, variants.pvis, variants.vtrack, variants.vscrim]);
  // Visual font applies even with the panel hidden (?uifont=inter).
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.uifont = variants.uifont;
    root.dataset.pagefont = variants.pagefont;
  }, [variants.uifont, variants.pagefont]);
  // Light-mode card and wallpaper looks (temporary) for every card grid; dark mode ignores them.
  // The hero and the showcase grid also carry them on their own wrapper (for the gallery).
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.lcards = variants.lcards;
    root.dataset.lwall = variants.lwall;
  }, [variants.lcards, variants.lwall]);
  // Settled 2026-12-08: every row is decided, so the panel shows only if a row gets a choice again.
  if (!enabled || !keys.some(hasChoice)) return null;
  return (
    <>
    <div className="fixed bottom-4 left-4 z-[60] font-ui">
      {open ? (
        <div className="hari-glass-blur flex max-h-[86vh] w-[min(94vw,580px)] flex-col gap-2 overflow-y-auto rounded-chrome bg-stage/85 p-3 text-stage-ink shadow-float ring-1 ring-white/10">
          <div className="flex items-center justify-between">
            <p className="text-ui font-medium">Variants</p>
            <span className="flex items-center gap-2">
              <button type="button" onClick={resetVariants} className="hari-press rounded-md px-2 py-1 text-ui-xs text-stage-ink-2 hover:text-stage-ink">
                Reset
              </button>
              <button type="button" aria-label="Close variants panel" onClick={() => setOpen(false)} className="hari-press rounded-md p-1 text-stage-ink-2 hover:text-stage-ink">
                <X className="size-3.5" />
              </button>
            </span>
          </div>
          {keys.filter(hasChoice).map((k) => (
            <Row key={k} k={k} value={variants[k]} />
          ))}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={cn("hari-press inline-flex items-center gap-2 rounded-inner bg-stage px-3.5 py-2 text-ui text-stage-ink shadow-float ring-1 ring-white/10")}
        >
          <SlidersHorizontal className="size-3.5" /> Variants
        </button>
      )}
    </div>
    </>
  );
}

