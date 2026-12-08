"use client";

import { LazyMotion, MotionConfig, domMax } from "motion/react";
import { ReactLenis } from "lenis/react";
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
 */
function useOffscreenPause(): void {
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
  }, []);
}

/**
 * Global client boundary pairing Lenis smooth scrolling with Motion's
 * reduced-bundle `LazyMotion`. Lenis is off with reduced motion and on touch screens.
 */
export function SmoothProviders({ children }: SmoothProvidersProps): ReactNode {
  useOffscreenPause();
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
      {motionTree}
    </ReactLenis>
  );
}
