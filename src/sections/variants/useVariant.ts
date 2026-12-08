"use client";

import { createContext, createElement, type ReactNode, useContext, useMemo, useSyncExternalStore } from "react";

/**
 * Temporary: lets us compare page variants live. Reads ?key=value from the URL,
 * then localStorage, then the defaults (which are also what the server renders).
 * Remove with VariantPanel once the winners are picked.
 */
export const VARIANT_OPTIONS = {
  page: ["auto", "light", "dark", "current"],
  heading: ["big", "duo"],
  pattern: ["grid", "wide"],
  cards: ["current", "harness", "visual"],
  cardsv: ["first", "new", "r3"],
  hxmotion: ["still", "moment", "glide"],
  hxspot: ["plain", "spot"],
  vbg: ["flat", "glow", "grain"],
  hxgrain: ["0", "1"],
  fade: ["v1", "v2"],
  phwall: ["mix", "desktop", "garden", "feather"],
  phlayout: ["bento", "tall", "switcher", "stack"],
  phcap: ["bottom", "top"],
  hero: ["tour", "compare", "layers", "harness"],
  heroframe: ["frost", "plain"],
  bento: ["light", "tray"],
  headline: ["list", "allin", "agents"],
  herosize: ["h86", "h68"],
  ctasize: ["cta-hero", "cta-title"],
  free: ["hero", "aurora", "wallpaper"],
  stickers: ["0", "1"],
  props: ["0", "1"],
  more: ["now", "full"],
  uifont: ["geist", "inter"],
  pagefont: ["current", "inter-text", "inter"],
  strip: ["tray", "side", "card", "picker", "grid", "cta", "float"],
  wheel: ["smooth", "quick", "native"],
  perf: ["standard", "lean"],
  pcards: ["off", "on"],
  ptabs: ["off", "on"],
  ptext: ["off", "on"],
  pband: ["off", "on"],
  pvis: ["off", "on"],
  vzoom: ["off", "on"],
  vtrack: ["off", "on"],
  vscrim: ["off", "on"],
  lcards: ["white", "mist", "grey", "glow"],
  lhero: ["rays", "wall", "both", "plain", "glow"],
  lwall: ["app", "bright"],
  lrays: ["warm", "deep", "peacock", "off"],
  phscheme: ["auto", "dark"],
} as const;

export type VariantKey = keyof typeof VARIANT_OPTIONS;
export type Variants = { [K in VariantKey]: (typeof VARIANT_OPTIONS)[K][number] };

export const DEFAULT_VARIANTS: Variants = {
  page: "auto",
  heading: "duo",
  pattern: "grid",
  cards: "harness",
  cardsv: "first",
  hxmotion: "moment",
  hxspot: "plain",
  vbg: "flat",
  hxgrain: "1",
  fade: "v2",
  phwall: "desktop",
  phlayout: "tall",
  phcap: "bottom",
  hero: "harness",
  heroframe: "frost",
  bento: "light",
  headline: "list",
  herosize: "h68",
  ctasize: "cta-title",
  free: "hero",
  stickers: "0",
  props: "0",
  more: "full",
  uifont: "inter",
  pagefont: "current",
  strip: "float",
  wheel: "smooth",
  perf: "lean",
  pcards: "on",
  ptabs: "on",
  ptext: "on",
  pband: "off",
  pvis: "on",
  vzoom: "off",
  vtrack: "on",
  vscrim: "off",
  lcards: "white",
  lhero: "both",
  lwall: "bright",
  lrays: "warm",
  phscheme: "auto",
};

const STORAGE_KEY = "hari-variants";
const PANEL_KEY = "hari-variants-panel";
const listeners = new Set<() => void>();
/** Options kept for the gallery (which sets them directly) but taken off the main page: the URL, storage and the panel ignore them. */
export const RETIRED_OPTIONS: Partial<Record<VariantKey, readonly string[]>> = {
  // Settled 2026-12-08: no toggles on the page. It follows the system theme (auto); the light/dark switch is gone.
  page: ["current", "light", "dark"],
  // Settled 2026-12-08: wider letters on; bigger crop and text backing retired.
  vtrack: ["off"], vzoom: ["on"], vscrim: ["on"],
  // Settled 2026-12-08: premium cards, tabs and visual text are on for good (backup tag backup/premium-toggles-2026-12-08).
  pcards: ["off"], ptabs: ["off"], pvis: ["off"],
  // Settled 2026-12-08 (backup tag backup/settle-sections-text-lean-2026-12-08): soft text on, lit band off, all sections, lean speed.
  ptext: ["off"], pband: ["on"], more: ["now"], perf: ["standard"],
  // Smooth wheel kept: same distance per wheel step as native (the visitor's own speed), only the motion glides.
  wheel: ["quick", "native"],
  heading: ["big"], headline: ["allin", "agents"],
  phwall: ["mix", "garden", "feather"],
  // Settled 2026-12-08 (backup tag backup/phone-layout-2026-12-08): the swipe row (tall) is the phone layout.
  phlayout: ["switcher", "stack", "bento"], phcap: ["top"],
  herosize: ["h86"], ctasize: ["cta-hero"],
  pattern: ["wide"],
  cards: ["current", "visual"],
  cardsv: ["new", "r3"],
  hxmotion: ["still", "glide"],
  hxgrain: ["0"],
  fade: ["v1"],
  heroframe: ["plain"],
  stickers: ["1"],
  props: ["1"],
  hxspot: ["spot"],
  hero: ["tour", "compare", "layers"],
  bento: ["tray"],
  free: ["aurora", "wallpaper"],
  lcards: ["mist", "grey", "glow"],
  lhero: ["rays", "wall", "plain", "glow"],
  lwall: ["app"],
  lrays: ["deep", "peacock", "off"],
  phscheme: ["dark"],
  uifont: ["geist"],
  strip: ["tray", "side", "card", "picker", "grid", "cta"],
  pagefont: ["inter-text", "inter"],
};

export function isRetired(key: VariantKey, value: string): boolean {
  return RETIRED_OPTIONS[key]?.includes(value) ?? false;
}

let cache: Variants | null = null;

function isOption<K extends VariantKey>(key: K, value: unknown): value is Variants[K] {
  return (VARIANT_OPTIONS[key] as readonly string[]).includes(String(value));
}

function read(): Variants {
  const next: Variants = { ...DEFAULT_VARIANTS };
  let stored: Partial<Record<VariantKey, string>> = {};
  try {
    stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}") as Partial<Record<VariantKey, string>>;
  } catch {
    stored = {};
  }
  const params = new URLSearchParams(window.location.search);
  for (const key of Object.keys(VARIANT_OPTIONS) as VariantKey[]) {
    const value = params.get(key) ?? stored[key];
    if (isOption(key, value) && !isRetired(key, value)) (next as Record<VariantKey, string>)[key] = value;
  }
  return next;
}

function snapshot(): Variants {
  if (!cache) {
    cache = read();
  }
  return cache;
}

function subscribe(cb: () => void): () => void {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

const ScopeContext = createContext<Partial<Variants> | null>(null);

/**
 * Forces some variants for everything inside it, over the page's own choice.
 * The gallery uses it to show each version side by side; scopes nest.
 */
export function VariantScope({ value, children }: { value: Partial<Variants>; children: ReactNode }): ReactNode {
  const parent = useContext(ScopeContext);
  const key = JSON.stringify(value);
  const merged = useMemo(() => ({ ...parent, ...(JSON.parse(key) as Partial<Variants>) }), [parent, key]);
  return createElement(ScopeContext.Provider, { value: merged }, children);
}

export function useVariants(): Variants {
  const base = useSyncExternalStore(subscribe, snapshot, () => DEFAULT_VARIANTS);
  const scope = useContext(ScopeContext);
  return useMemo(() => (scope ? { ...base, ...scope } : base), [base, scope]);
}

export function useVariant<K extends VariantKey>(key: K): Variants[K] {
  return useVariants()[key];
}

export function setVariant<K extends VariantKey>(key: K, value: Variants[K]): void {
  const next = { ...snapshot(), [key]: value };
  cache = next;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  const url = new URL(window.location.href);
  url.searchParams.set(key, value);
  window.history.replaceState(window.history.state, "", url);
  for (const cb of listeners) cb();
}

export function resetVariants(): void {
  window.localStorage.removeItem(STORAGE_KEY);
  const url = new URL(window.location.href);
  for (const key of Object.keys(VARIANT_OPTIONS)) url.searchParams.delete(key);
  window.history.replaceState(window.history.state, "", url);
  cache = { ...DEFAULT_VARIANTS };
  for (const cb of listeners) cb();
}

function panelSnapshot(): boolean {
  if (process.env.NEXT_PUBLIC_VARIANT_PANEL === "1") return true;
  const flag = new URLSearchParams(window.location.search).get("variants");
  if (flag === "1") window.localStorage.setItem(PANEL_KEY, "1");
  if (flag === "0") window.localStorage.removeItem(PANEL_KEY);
  return window.localStorage.getItem(PANEL_KEY) === "1";
}

export function usePanelEnabled(): boolean {
  return useSyncExternalStore(subscribe, panelSnapshot, () => false);
}
