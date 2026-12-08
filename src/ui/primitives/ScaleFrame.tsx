"use client";

import { type ReactNode, useLayoutEffect, useRef, useState } from "react";
import { cn } from "../cn";

interface ScaleFrameProps {
  /** The size the mock is designed at. It scales down (or up) to fit the width. */
  width: number;
  height: number;
  children: ReactNode;
  className?: string;
  /** Upper scale limit (default 1.25). */
  max?: number;
}

/**
 * Renders a fixed-size mock and scales it to the available width, so the rebuilt
 * Hari UI keeps its real proportions at every screen size. Height is reserved by
 * aspect-ratio, so nothing shifts while it measures.
 */
export function ScaleFrame({ width, height, children, className, max = 1.25 }: ScaleFrameProps): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const measure = (): void => setScale(Math.min(max, node.clientWidth / width));
    // ResizeObserver reports the first size right away.
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [width, max]);

  return (
    <div ref={ref} className={cn("relative w-full", className)} style={{ aspectRatio: `${width} / ${height}` }}>
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{
          width,
          height,
          transform: `scale(${scale ?? 1})`,
          opacity: scale === null ? 0 : 1,
        }}
      >
        {children}
      </div>
    </div>
  );
}
