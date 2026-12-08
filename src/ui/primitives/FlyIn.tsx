"use client";

import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { type ReactNode, useEffect, useRef } from "react";
import { cn } from "../cn";
import { useReduced } from "../motion";

interface FlyInProps {
  children: ReactNode;
  className?: string;
  /** Page scroll (px) over which the flight happens. */
  distance?: number;
  /** Delay within the flight, 0–0.5, so pieces don't all land at once. */
  stagger?: number;
}

/**
 * Something on the page edge that flies into Hari's sidebar as you scroll
 * (`[data-fly-target]`, set by the hero's Sidebar). Transform and opacity only;
 * still with reduced motion.
 */
export function FlyIn({ children, className, distance = 520, stagger = 0 }: FlyInProps): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const delta = useRef({ x: 0, y: 0 });
  const reduced = useReduced();
  const { scrollY } = useScroll();

  useEffect(() => {
    if (reduced) return;
    const measure = (): void => {
      const node = ref.current;
      const target = document.querySelector<HTMLElement>("[data-fly-target]");
      if (!node || !target) return;
      // Both rects shift equally with scroll, so their difference holds at any scroll.
      const a = node.getBoundingClientRect();
      const b = target.getBoundingClientRect();
      delta.current = {
        x: b.left + Math.min(b.width, 160) / 2 - (a.left + a.width / 2),
        y: b.top + 120 - (a.top + a.height / 2),
      };
    };
    measure();
    const late = window.setTimeout(measure, 600);
    window.addEventListener("resize", measure);
    return () => {
      window.clearTimeout(late);
      window.removeEventListener("resize", measure);
    };
  }, [reduced]);

  const progress = useTransform(scrollY, (y) => {
    const raw = y / distance - stagger;
    const k = Math.min(1, Math.max(0, raw / (1 - stagger)));
    return k * k * (3 - 2 * k);
  });
  const transform = useTransform(progress, (k) => {
    const { x, y } = delta.current;
    return `translate3d(${x * k}px, ${y * k}px, 0) scale(${1 - 0.7 * k})`;
  });
  const opacity = useTransform(progress, [0, 0.75, 1], [1, 0.9, 0]);

  return (
    <div ref={ref} aria-hidden className={cn("pointer-events-none", className)}>
      {reduced ? children : <m.div style={{ transform, opacity }}>{children}</m.div>}
    </div>
  );
}
