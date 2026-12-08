"use client";

import dynamic from "next/dynamic";
import { type ReactNode, useRef, useSyncExternalStore } from "react";
import { cn } from "../cn";
import { useMediaQuery, useReduced } from "../motion";

/* The shaders load after the page is up, in their own chunk: the headline never waits for them. */
const LightRays = dynamic(() => import("./LightRays"), { ssr: false });
const SideRays = dynamic(() => import("./SideRays"), { ssr: false });

export type RaysKind = "beams" | "side";
export type RaysTone = "peacock" | "white" | "stock";
/** Light mode only: warm (blossom terracotta, matches the bright walls), peacock ink, or no rays. */
/** `deep`: the warm hue, darker and stronger, so the light reads as beams rather than a haze. */
export type LightRaysTone = "warm" | "deep" | "peacock" | "off";

function subscribeTheme(cb: () => void): () => void {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-page"] });
  return () => mo.disconnect();
}

/** A colour token as "#rrggbb" (what the shaders read). */
function token(name: string, fallback: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

/**
 * Light falling behind the hero (React Bits Light Rays / Side Rays). In dark the beams glow;
 * on the light canvas glowing light vanishes, so there the shader draws them in deep peacock ink
 * (lightMode), beams only. Cursor
 * pull is barely there, the click pulse and cursor shadow are off, and with reduced motion
 * the rays hold still. Rendered at 1× pixels: the light is soft, so sharper costs GPU for nothing.
 */
export function Rays({
  kind,
  tone = "peacock",
  lightTone = "warm",
  className,
}: {
  kind: RaysKind;
  tone?: RaysTone;
  lightTone?: LightRaysTone;
  className?: string;
}): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  // null on the server and before mount: the rays start once the page has a theme to read.
  const theme = useSyncExternalStore(
    subscribeTheme,
    () => (ref.current ? (ref.current.closest('[data-page="dark"]') ? "dark" : "light") : null),
    () => null,
  );
  const dark = theme === "dark";
  const reduced = useReduced();
  const narrow = useMediaQuery("(max-width: 767px)");

  let rays: ReactNode = null;
  if (theme === "light" && kind === "beams" && lightTone !== "off") {
    const deep = lightTone === "deep";
    rays = (
      <LightRays
        raysOrigin="top-center"
        raysColor={lightTone === "peacock" ? token("--color-peacock", "#0e6e72") : deep ? "#a9563e" : "#c9785c"}
        raysSpeed={reduced ? 0 : 0.8}
        lightSpread={narrow ? 1.2 : 0.8}
        rayLength={deep ? 2.2 : 1.8}
        intensity={deep ? 2 : 1.3}
        lightMode
        opacity={deep ? 1 : 0.9}
        followMouse={!reduced}
        mouseInfluence={0.04}
        cursorShadow={false}
        clickPulse={false}
        maxDevicePixelRatio={1}
      />
    );
  } else if (dark) {
    const glow = token("--color-peacock-glow", "#3bb3ac");
    const blue = token("--color-peacock-blue", "#2f7fd6");
    if (kind === "beams") {
      rays = (
        <LightRays
          raysOrigin="top-center"
          raysColor={tone === "peacock" ? glow : "#ffffff"}
          raysSpeed={reduced ? 0 : 0.8}
          lightSpread={narrow ? 1.2 : 0.8}
          rayLength={1.8}
          intensity={tone === "stock" ? 1 : 0.85}
          followMouse={!reduced}
          mouseInfluence={0.04}
          cursorShadow={false}
          clickPulse={false}
          maxDevicePixelRatio={1}
        />
      );
    } else {
      const [one, two] = tone === "peacock" ? [glow, blue] : tone === "white" ? ["#ffffff", "#dce8f5"] : ["#ffc46b", "#96c8ff"];
      rays = (
        <SideRays
          origin="top-right"
          rayColor1={one}
          rayColor2={two}
          speed={reduced ? 0 : 1.6}
          intensity={tone === "stock" ? 2 : 1.5}
          followMouse={!reduced}
          mouseInfluence={0.12}
          maxDevicePixelRatio={1}
        />
      );
    }
  }

  return (
    <div ref={ref} aria-hidden className={cn("hari-rays", className)}>
      {rays}
    </div>
  );
}
