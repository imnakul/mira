"use client";

import { LazyMotion, MotionConfig, domMax } from "motion/react";
import { ReactLenis, useLenis } from "lenis/react";
import { type ReactNode, useEffect, useSyncExternalStore } from "react";

interface SmoothProvidersProps {
  children: ReactNode;
}

/**
 * Native scrolling when motion is reduced, or on touch screens (phones, tablets):
 * there the browser's own momentum scroll feels faster than Lenis.
 */
const NATIVE_SCROLL_QUERY = "(prefers-reduced-motion: reduce), (pointer: coarse)";

function subscribeNativeScroll(onStoreChange: () => void): () => void {
  const mediaQuery = window.matchMedia(NATIVE_SCROLL_QUERY);
  mediaQuery.addEventListener("change", onStoreChange);
  return () => {
    mediaQuery.removeEventListener("change", onStoreChange);
  };
}

function getNativeScrollSnapshot(): boolean {
  return window.matchMedia(NATIVE_SCROLL_QUERY).matches;
}

function getNativeScrollServerSnapshot(): boolean {
  return false;
}

/**
 * Pauses every CSS loop in a page section that is off screen (`data-offscreen`,
 * see tokens.css). Without it, the status rings and harness loops of every
 * section keep running while you scroll, which made scrolling lag.
 * Call it inside the page content (not around it): it must run after that content
 * has hydrated, or the added attribute breaks hydration. `key` re-scans on a new page.
 */
export function useOffscreenPause(key?: string): void {
  useEffect(() => {
    const sections = document.querySelectorAll("main section, section[id]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.toggleAttribute("data-offscreen", !e.isIntersecting);
      },
      { rootMargin: "200px 0px" },
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
}

/**
 * Lenis only re-measures the page when <html> changes size, and here <html> is fixed to
 * the window height. So after moving to a longer page (or a demo growing), it kept the old
 * height and stopped scrolling early. Watch the body instead and re-measure on any change.
 */
function LenisResizeOnContent(): null {
  const lenis = useLenis();
  useEffect(() => {
    if (!lenis) return;
    const ro = new ResizeObserver(() => lenis.resize());
    ro.observe(document.body);
    return () => ro.disconnect();
  }, [lenis]);
  return null;
}

/**
 * Global client boundary pairing Lenis smooth scrolling with Motion's
 * reduced-bundle `LazyMotion`. Lenis is off with reduced motion and on touch screens.
 */
export function SmoothProviders({ children }: SmoothProvidersProps): ReactNode {
  const nativeScroll = useSyncExternalStore(
    subscribeNativeScroll,
    getNativeScrollSnapshot,
    getNativeScrollServerSnapshot,
  );

  const motionTree = (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );

  if (nativeScroll) {
    return motionTree;
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.095,
        duration: 1.15,
        smoothWheel: true,
        anchors: true,
      }}
    >
      <LenisResizeOnContent />
      {motionTree}
    </ReactLenis>
  );
}
