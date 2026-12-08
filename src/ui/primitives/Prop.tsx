"use client";

import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { type ReactNode, useRef } from "react";
import { cn } from "../cn";

interface PropProps {
  /** A transparent PNG/WebP render. Until it exists, `children` is the placeholder. */
  src?: string;
  alt: string;
  width: number;
  height: number;
  /** Scroll depth: px moved over one screen of scroll (negative moves up). */
  depth?: number;
  rotate?: number;
  className?: string;
  children?: ReactNode;
}

/** A real-looking object at the page edge with a soft shadow and slight scroll depth. */
export function Prop({ src, alt, width, height, depth = -60, rotate = 0, className, children }: PropProps): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-depth / 2, depth / 2]);
  const transform = useTransform(y, (v) => `translate3d(0, ${v}px, 0) rotate(${rotate}deg)`);
  return (
    <div ref={ref} aria-hidden className={cn("pointer-events-none select-none", className)} style={{ width, height }}>
      <m.div style={{ transform }} className="size-full drop-shadow-[0_24px_30px_rgb(13_15_18/0.28)]">
        {src ? <Image src={src} alt={alt} width={width} height={height} className="size-full object-contain" /> : children}
      </m.div>
    </div>
  );
}
