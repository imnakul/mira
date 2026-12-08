"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";
import { EASE } from "../motion";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li";
}

/** Fades content up 10px once, when it enters the screen. Reduced motion: opacity only. */
export function Reveal({ children, delay = 0, className, as = "div" }: RevealProps): ReactNode {
  const Tag = as === "li" ? m.li : m.div;
  return (
    <Tag
      initial={{ opacity: 0, transform: "translate3d(0, 10px, 0)" }}
      whileInView={{ opacity: 1, transform: "translate3d(0, 0, 0)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: EASE.out }}
      className={className}
    >
      {children}
    </Tag>
  );
}
