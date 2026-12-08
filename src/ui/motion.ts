"use client";

/**
 * Motion presets and shared animation hooks. Client components only.
 * Durations and easings mirror tokens.css; see DESIGN.md › Motion.
 */

import { useLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import {
  type RefObject,
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";

export const EASE = {
  out: [0.23, 1, 0.32, 1],
  inOut: [0.77, 0, 0.175, 1],
  drawer: [0.32, 0.72, 0, 1],
} as const;

export const DURATION = {
  press: 0.16,
  fast: 0.2,
  base: 0.24,
  slow: 0.42,
  story: 0.8,
} as const;

export const SPRING = {
  /** Highlights and gliding fills. */
  snappy: { type: "spring", duration: 0.4, bounce: 0 },
  /** Larger panels and cards. */
  soft: { type: "spring", duration: 0.6, bounce: 0 },
  /** Playful pieces only (stickers). */
  playful: { type: "spring", duration: 0.7, bounce: 0.18 },
} as const;

/** Speed = Lean (temporary toggle, `data-perf` on <html>): swaps drop the blur. */
function lightPerf(): boolean {
  return typeof document !== "undefined" && document.documentElement.dataset.perf === "lean";
}

/**
 * Crossfade with a small blur bridge, so two states read as one change. Getters, so a
 * spread (`{...BLUR_SWAP}`) reads Speed at render time: Lean is a plain crossfade.
 */
export const BLUR_SWAP = {
  get initial() {
    return lightPerf() ? { opacity: 0 } : { opacity: 0, filter: "blur(4px)" };
  },
  get animate() {
    return lightPerf() ? { opacity: 1 } : { opacity: 1, filter: "blur(0px)" };
  },
  get exit() {
    return lightPerf() ? { opacity: 0 } : { opacity: 0, filter: "blur(4px)" };
  },
  transition: { duration: DURATION.base, ease: EASE.out },
};

/**
 * Tab content swap: a fade plus a 12px slide toward where you're going (direction-aware).
 * Pass the direction (1 forward, -1 back, 0 for reduced motion) as `custom` on both
 * AnimatePresence and the child, so the leaving view uses the new direction too.
 */
export const SLIDE_SWAP = {
  variants: {
    enter: (d: number) => ({ opacity: 0, transform: `translateX(${d * 12}px)` }),
    center: { opacity: 1, transform: "translateX(0px)" },
    exit: (d: number) => ({ opacity: 0, transform: `translateX(${d * -12}px)` }),
  },
  initial: "enter",
  animate: "center",
  exit: "exit",
  transition: { duration: 0.3, ease: EASE.out },
} as const;

/** The direction of the last index change: 1 forward, -1 back (0 with reduced motion). Wraps count as forward. */
export function useSwapDirection(index: number, count: number): number {
  const reduced = useReduced();
  const [state, setState] = useState({ index, dir: 1 });
  if (state.index !== index) {
    const wrappedForward = state.index === count - 1 && index === 0;
    const wrappedBack = state.index === 0 && index === count - 1 && count > 2;
    const dir = wrappedForward ? 1 : wrappedBack ? -1 : index > state.index ? 1 : -1;
    setState({ index, dir });
  }
  return reduced ? 0 : state.dir;
}

/** Prefers-reduced-motion as a boolean (false on the server). */
export function useReduced(): boolean {
  return useReducedMotion() ?? false;
}

function subscribeVisibility(cb: () => void): () => void {
  document.addEventListener("visibilitychange", cb);
  return () => document.removeEventListener("visibilitychange", cb);
}

/** True while the tab is visible. */
export function usePageVisible(): boolean {
  return useSyncExternalStore(
    subscribeVisibility,
    () => document.visibilityState === "visible",
    () => true,
  );
}

/** True while the element is at least partly on screen. */
export function useInView(
  ref: RefObject<Element | null>,
  { margin = "0px", threshold = 0.15, once = false }: { margin?: string; threshold?: number; once?: boolean } = {},
): boolean {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && once) observer.disconnect();
      },
      { rootMargin: margin, threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, margin, threshold, once]);
  return inView;
}

export interface InViewLoop {
  /** Animate now: on screen, tab visible, not paused, motion allowed. */
  playing: boolean;
  inView: boolean;
  paused: boolean;
  setPaused: (next: boolean) => void;
  togglePaused: () => void;
  /** Reduced motion: render a still frame. */
  reduced: boolean;
}

/**
 * The single rule for every looping demo: play only in view, stop when the tab
 * is hidden or the visitor pressed pause, and hold a still frame with reduced motion.
 */
export function useInViewLoop(ref: RefObject<Element | null>, threshold = 0.2): InViewLoop {
  const inView = useInView(ref, { threshold });
  const visible = usePageVisible();
  const reduced = useReduced();
  const [paused, setPaused] = useState(false);
  const togglePaused = useCallback(() => setPaused((p) => !p), []);
  return {
    playing: inView && visible && !paused && !reduced,
    inView,
    paused,
    setPaused,
    togglePaused,
    reduced,
  };
}

/**
 * Steps through `count` frames every `interval` ms while `playing`.
 * `durations` can set a per-step length.
 */
export function useStepper(
  count: number,
  interval: number,
  playing: boolean,
  durations?: readonly number[],
): [number, (next: number) => void] {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!playing || count < 2) return;
    const ms = durations?.[step] ?? interval;
    const id = window.setTimeout(() => setStep((s) => (s + 1) % count), ms);
    return () => window.clearTimeout(id);
  }, [playing, count, interval, step, durations]);
  return [step, setStep];
}

/** Reveals `text` one character at a time while `playing`; returns the visible slice. */
export function useTypewriter(text: string, playing: boolean, speed = 28): string {
  const [state, setState] = useState({ text, length: 0 });
  const length = state.text === text ? state.length : 0;
  useEffect(() => {
    if (!playing || length >= text.length) return;
    const id = window.setTimeout(() => setState({ text, length: length + 1 }), speed);
    return () => window.clearTimeout(id);
  }, [playing, length, text, speed]);
  if (!playing && length === 0) return text;
  return text.slice(0, length);
}

function subscribeMinute(cb: () => void): () => void {
  const id = window.setInterval(cb, 30_000);
  return () => window.clearInterval(id);
}

/** The visitor's local hours and minutes ("HH:MM"), null on the server. */
export function useLocalTime(): { label: string; hour: number } | null {
  const label = useSyncExternalStore(
    subscribeMinute,
    () => {
      const d = new Date();
      return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
    },
    () => null,
  );
  if (!label) return null;
  return { label, hour: Number(label.slice(0, 2)) };
}

/** True while the media query matches (false on the server). */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (cb) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", cb);
      return () => mql.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export type VisitorPlatform = "windows" | "android" | "other";

const noopSubscribe = (): (() => void) => () => {};

/** The visitor's platform from the user agent; null on the server. */
export function usePlatform(): VisitorPlatform | null {
  return useSyncExternalStore(
    noopSubscribe,
    () => {
      const ua = navigator.userAgent;
      if (/Android/i.test(ua)) return "android";
      if (/Windows/i.test(ua)) return "windows";
      return "other";
    },
    () => null,
  );
}

/**
 * Scrolls to an element by id: through Lenis when it is running (smooth, same feel as the
 * rest of the page), otherwise natively (instant with reduced motion). `offset` keeps the
 * target clear of the sticky navbar.
 */
export function useScrollToId(offset = 112): (id: string) => void {
  const lenis = useLenis();
  const reduced = useReduced();
  return useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      // Lenis already keeps the page's scroll-padding-top clear, so only add the rest.
      const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      if (lenis) lenis.scrollTo(el, { offset: padding - offset });
      else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: reduced ? "auto" : "smooth" });
    },
    [lenis, reduced, offset],
  );
}
