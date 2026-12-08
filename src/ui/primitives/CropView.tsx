"use client";

import { type ReactNode, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { cn } from "../cn";
import { useReduced } from "../motion";

export interface CropFocus {
  /** Left and top of the region to show, in the child's design pixels. */
  x: number;
  y: number;
  /** Width of the region to show, in design pixels. Height follows the tile. */
  w: number;
}

/** still: a crisp crop. moment: the view's marked parts play once. glide: the camera eases into the crop once. */
export type CropMotion = "still" | "moment" | "glide";

interface CropViewProps {
  children: ReactNode;
  focus: CropFocus;
  /** Which corner stays crisp (and keeps a small margin); the other two edges fade out. */
  anchor?: "tl" | "tr";
  motion?: CropMotion;
  /** Dims the window around the parts marked `data-hx-key`, with a soft accent ring. */
  spot?: boolean;
  /**
   * How a narrow tile zooms (temporary, for comparing). `first`: 1.4× on the focus region,
   * so the feature's text reads large. `new`: centres the part marked `main`. `r3`: the whole
   * focus region with a margin on both sides, and only that margin fades (nothing in the
   * region is hidden); phones centre the main part as in `new`.
   */
  version?: "first" | "new" | "r3";
  /**
   * Bigger crop: never draw the window smaller than this. The region narrows (and moves to
   * keep the part marked `main` in view), so text stays near its real size.
   */
  minScale?: number;
  className?: string;
}

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface Place {
  tx: number;
  ty: number;
  scale: number;
}

/** Below this tile width, the crop zooms onto the main marked part, so text stays readable. */
const NARROW = 440;
const GLIDE_MS = 3200;
/** The longest moment (delay + animation) is under this, so a replay never cuts one short. */
const REPLAY_GAP_MS = 2400;
/** How long the parts take to glide back before the moment plays again on hover. */
const REPLAY_OUT_MS = 280;

function placeRegion(r: CropFocus, anchor: "tl" | "tr", w: number, pad: number, inset = false): Place {
  // inset: the region also keeps a margin on the far side, so the edge fade stays outside it.
  const scale = (w - pad * (inset ? 2 : 1)) / r.w;
  // tl: the region's left edge sits at the margin. tr: its right edge sits at the far margin.
  const tx = anchor === "tl" ? pad - r.x * scale : w - pad - (r.x + r.w) * scale;
  return { tx, ty: pad - r.y * scale, scale };
}

/** The first version's narrow zoom: under 520px, 72% of the focus width, kept on the anchored edge. */
function firstRegion(r: CropFocus, anchor: "tl" | "tr", w: number): CropFocus {
  if (w >= 520) return r;
  const span = r.w * 0.72;
  return anchor === "tl" ? { ...r, w: span } : { ...r, x: r.x + r.w - span, w: span };
}

/**
 * On a narrow tile: a region about 400 design px wide around the main part (text near 11px),
 * with the part centred in the band above the caption (the top ~55% of the tile).
 */
function narrowRegion(key: Box, limit: number, tileW: number, tileH: number): CropFocus {
  const w = Math.min(560, Math.max(380, key.w + 64));
  const band = (tileH * 0.55) / ((tileW - 16) / w);
  const x = Math.min(Math.max(0, key.x + key.w / 2 - w / 2), Math.max(0, limit - w));
  return { x, y: Math.max(0, key.y + key.h / 2 - band / 2), w };
}

/** Narrows a region so it is drawn at `minScale` or more, keeping the main part (or the anchored edge) in view. */
function zoomRegion(r: CropFocus, minScale: number, anchor: "tl" | "tr", room: number, tileH: number, main: Box | null): CropFocus {
  const w = room / minScale;
  if (r.w <= w) return r;
  const lo = r.x;
  const hi = r.x + r.w - w;
  const edge = anchor === "tl" ? lo : hi;
  // Stay on the window's own edge when the main part already fits; otherwise centre on it.
  const fits = !main || (anchor === "tl" ? main.x + main.w <= lo + w : main.x >= hi);
  const x = fits ? edge : Math.min(Math.max(lo, main.x + main.w / 2 - w / 2), hi);
  // Keep the main part inside the visible height too (about the top 60% sits above the caption).
  const seen = (tileH * 0.6) / minScale;
  const y = main && main.y + main.h > r.y + seen ? Math.max(0, main.y + main.h / 2 - seen / 2) : r.y;
  return { x, y, w };
}

/** Where the glide starts: a little wider, and shifted toward the window's middle. */
function glideStart(r: CropFocus, anchor: "tl" | "tr", limit: number): CropFocus {
  const w = r.w * 1.14;
  const shift = r.w * 0.16;
  const x = anchor === "tl" ? r.x + shift : r.x - shift;
  return { x: Math.min(Math.max(0, x), Math.max(0, limit - w)), y: r.y + 56, w };
}

/**
 * Zooms into one area of a large mock (the Hari harness), like a crop of a screenshot.
 * The region fills the width, one window corner keeps a small margin, and the far edges
 * fade into the tile (mask). Parts marked `data-hx-key` drive the narrow-tile zoom and the
 * highlight; parts marked `data-hx-in` play once in the `moment` motion (tokens.css).
 */
export function CropView({ children, focus, anchor = "tl", motion = "still", spot = false, version = "new", minScale, className }: CropViewProps): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const reduced = useReduced();
  const [width, setWidth] = useState<number | null>(null);
  const [height, setHeight] = useState(0);
  const [keys, setKeys] = useState<{ boxes: Box[]; main: Box | null; limit: number }>({ boxes: [], main: null, limit: 1440 });
  const [seen, setSeen] = useState(false);
  const [glideDone, setGlideDone] = useState(false);
  const playedAt = useRef(0);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new ResizeObserver(() => {
      setWidth(node.clientWidth);
      setHeight(node.clientHeight);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // The marked parts, in design pixels (independent of the current scale and of transforms
  // that are still playing, so it is measured before the moment starts).
  useLayoutEffect(() => {
    const root = inner.current;
    if (!root || width === null) return;
    const rect = root.getBoundingClientRect();
    const s = rect.width / (root.offsetWidth || 1);
    if (!s) return;
    const toBox = (el: Element): Box => {
      const r = el.getBoundingClientRect();
      return { x: (r.left - rect.left) / s, y: (r.top - rect.top) / s, w: r.width / s, h: r.height / s };
    };
    const marked = Array.from(root.querySelectorAll("[data-hx-key]"));
    const main = root.querySelector('[data-hx-key="main"]') ?? marked[0] ?? null;
    setKeys({ boxes: marked.map(toBox), main: main ? toBox(main) : null, limit: root.offsetWidth });
  }, [width]);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const w = width ?? 0;
  const narrow = w > 0 && w < NARROW && version !== "first";
  const inset = version === "r3";
  const pad = narrow ? 16 : Math.min(40, Math.max(18, w * 0.055));
  const base =
    version === "first" ? firstRegion(focus, anchor, w) : narrow && keys.main ? narrowRegion(keys.main, keys.limit, w, height) : narrow ? { ...focus, w: focus.w * 0.72 } : focus;
  const region = minScale && w ? zoomRegion(base, minScale, anchor, w - pad * (inset ? 2 : 1), height, keys.main) : base;
  const target = w ? placeRegion(region, anchor, w, pad, inset) : { tx: 0, ty: 0, scale: 1 };
  const gliding = motion === "glide" && !reduced && !glideDone;
  const at = gliding && !seen && w ? placeRegion(glideStart(region, anchor, keys.limit), anchor, w, pad, inset) : target;
  const play = (seen || reduced) && width !== null;
  // Bigger crop: an edge the zoom cut through (not the window's own edge) fades instead of ending hard.
  const cutX = region !== base && (anchor === "tl" ? region.x > base.x + 1 : region.x + region.w < base.x + base.w - 1);
  const cutY = region !== base && region.y > base.y + 1;
  const fade = cutX || cutY ? "hari-fade-zoom" : inset ? (narrow ? "hari-fade-rim" : anchor === "tl" ? "hari-fade-rim-r" : "hari-fade-rim-l") : narrow ? "hari-fade-narrow" : anchor === "tl" ? "hari-fade-br" : "hari-fade-bl";

  // The moment plays again when a mouse enters the tile (not while it is still playing).
  useEffect(() => {
    if (play) playedAt.current = performance.now();
  }, [play]);
  useEffect(() => {
    const node = ref.current;
    const host = node?.closest("figure") ?? node?.parentElement;
    if (!node || !host || motion !== "moment" || reduced) return;
    // No snap: each part glides back to its starting frame (ease-out), then its own animation restarts.
    const replay = (e: PointerEvent): void => {
      if (e.pointerType !== "mouse" || !node.hasAttribute("data-hx-play")) return;
      if (performance.now() - playedAt.current < REPLAY_GAP_MS) return;
      playedAt.current = performance.now();
      for (const el of Array.from(node.querySelectorAll<HTMLElement>("[data-hx-in]"))) {
        for (const anim of el.getAnimations()) {
          const first = (anim.effect as KeyframeEffect | null)?.getKeyframes()[0];
          const now = getComputedStyle(el);
          const from: Keyframe = { opacity: now.opacity, transform: now.transform };
          const to: Keyframe = { opacity: first?.opacity ?? now.opacity, transform: first?.transform ?? "none" };
          if (first && "strokeDashoffset" in first) {
            from.strokeDashoffset = now.strokeDashoffset;
            to.strokeDashoffset = first.strokeDashoffset;
          }
          anim.pause();
          const out = el.animate([from, to], { duration: REPLAY_OUT_MS, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "forwards" });
          out.onfinish = () => {
            anim.currentTime = 0;
            anim.play();
            out.cancel();
          };
        }
      }
    };
    host.addEventListener("pointerenter", replay);
    return () => host.removeEventListener("pointerenter", replay);
  }, [motion, reduced]);


  return (
    <div ref={ref} aria-hidden data-hx-motion={motion} data-hx-play={play ? "" : undefined} data-cut-x={cutX ? "" : undefined} data-cut-y={cutY ? "" : undefined} className={cn("absolute inset-0 overflow-hidden", fade, className)}>
      <div
        ref={inner}
        className="absolute left-0 top-0 origin-top-left"
        onTransitionEnd={(e) => {
          if (e.target === e.currentTarget && e.propertyName === "transform") setGlideDone(true);
        }}
        style={{
          transform: `translate3d(${at.tx}px, ${at.ty}px, 0) scale(${at.scale})`,
          opacity: width === null ? 0 : 1,
          transition: gliding && seen ? `transform ${GLIDE_MS}ms cubic-bezier(0.45, 0, 0.15, 1)` : undefined,
        }}
      >
        {children}
        {spot && keys.boxes.length > 0 ? <Spot boxes={keys.boxes} on={play} /> : null}
      </div>
    </div>
  );
}

/** Dims everything but the marked parts, and rings them in the accent. Drawn in design pixels. */
function Spot({ boxes, on }: { boxes: readonly Box[]; on: boolean }): ReactNode {
  const id = useId();
  const pad = 8;
  const holes = boxes.map((b) => ({ x: b.x - pad, y: b.y - pad, w: b.w + pad * 2, h: b.h + pad * 2 }));
  return (
    <svg className="hari-hx-spot pointer-events-none absolute inset-0 size-full" data-on={on ? "" : undefined}>
      <defs>
        <mask id={id}>
          <rect width="100%" height="100%" fill="white" />
          {holes.map((h, i) => (
            <rect key={i} x={h.x} y={h.y} width={h.w} height={h.h} rx={14} fill="black" />
          ))}
        </mask>
      </defs>
      <rect width="100%" height="100%" mask={`url(#${id})`} className="hari-hx-spot-dim" />
      {holes.map((h, i) => (
        <rect key={i} x={h.x} y={h.y} width={h.w} height={h.h} rx={14} fill="none" className="hari-hx-spot-ring" />
      ))}
    </svg>
  );
}
