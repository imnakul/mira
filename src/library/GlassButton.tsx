"use client";

import Link from "next/link";
import { type CSSProperties, type ReactNode, useEffect, useId, useRef, useState } from "react";

interface GlassButtonProps {
  href: string;
  children: ReactNode;
  /** clear: the main action, clear glass with a faint teal tint. smoke: the quieter one. */
  tone?: "clear" | "smoke";
  icon?: ReactNode;
  external?: boolean;
  /** sm: a compact version for tight spots like the sidebar footer. */
  size?: "md" | "sm";
}

/**
 * A displacement map for a lens: flat grey in the middle (no shift), red and green ramps at the
 * edges, so the backdrop bends near the rim like the edge of a thick piece of glass.
 */
function lensMap(w: number, h: number): string {
  const band = Math.round(Math.min(h, w) * 0.42);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="r" x2="1"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#f00"/></linearGradient><linearGradient id="g" y2="1" x2="0"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#0f0"/></linearGradient><filter id="b"><feGaussianBlur stdDeviation="${band / 2.4}"/></filter></defs><rect width="${w}" height="${h}" fill="url(#r)"/><rect width="${w}" height="${h}" fill="url(#g)" style="mix-blend-mode:screen"/><rect x="${band / 2}" y="${band / 2}" width="${w - band}" height="${h - band}" rx="${band / 2}" fill="#808080" filter="url(#b)"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/**
 * Mira's glass call to action. Real refraction (the backdrop bends at the rim) runs where the
 * browser can put an SVG filter in backdrop-filter, which today is Chromium (Chrome, Edge);
 * elsewhere it is frosted glass with the same rim and highlight.
 */
export function GlassButton({ href, children, tone = "clear", icon, external = false, size = "md" }: GlassButtonProps): ReactNode {
  const ref = useRef<HTMLAnchorElement>(null);
  const id = `mira-lens-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const el = ref.current;
    // navigator.userAgentData only exists in Chromium, the one engine that refracts a backdrop.
    if (!el || !("userAgentData" in navigator)) return;
    const ro = new ResizeObserver(([e]) => {
      const w = Math.round(e.borderBoxSize[0].inlineSize);
      const h = Math.round(e.borderBoxSize[0].blockSize);
      setBox((b) => (b && b.w === w && b.h === h ? b : { w, h }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const style = box ? ({ "--mira-lens": `url(#${id})` } as CSSProperties) : undefined;

  return (
    <Link
      ref={ref}
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      data-lens={box ? "" : undefined}
      data-size={size === "sm" ? "sm" : undefined}
      style={style}
      className={`mira-glass mira-glass-${tone}`}
    >
      {box ? (
        <svg aria-hidden width="0" height="0" className="absolute">
          <filter id={id} x="0" y="0" width={box.w} height={box.h} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feImage href={lensMap(box.w, box.h)} x="0" y="0" width={box.w} height={box.h} preserveAspectRatio="none" result="map" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale={Math.min(box.h * 0.6, 28)} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
      ) : null}
      <span className="mira-glass-label">{children}</span>
      {icon ? <span className="mira-glass-icon">{icon}</span> : null}
    </Link>
  );
}

