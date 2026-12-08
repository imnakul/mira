"use client";

import type { ReactNode } from "react";
import { cn } from "@/ui";

export interface DemoProps {
  playing: boolean;
}

/** Centres a demo in the tile screen with even padding. */
export function Center({ children, className }: { children: ReactNode; className?: string }): ReactNode {
  return <div className={cn("flex size-full items-center justify-center p-4 font-ui text-stage-ink", className)}>{children}</div>;
}

/** A dark glass card: the base of most tile demos. */
export function Glass({ children, className }: { children: ReactNode; className?: string }): ReactNode {
  return <div className={cn("rounded-inner bg-glass ring-1 ring-white/9", className)}>{children}</div>;
}

/** Fades and lifts an item in when `on`. */
export function Appear({ on, children, className }: { on: boolean; children: ReactNode; className?: string }): ReactNode {
  return (
    <div
      className={cn("transition-[opacity,transform] duration-300 ease-out", className)}
      style={{ opacity: on ? 1 : 0, transform: on ? "none" : "translateY(6px)" }}
    >
      {children}
    </div>
  );
}
