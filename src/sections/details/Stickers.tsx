"use client";

import type { ReactNode } from "react";
import { CheckSquare, FlyIn, Globe, MessageSquare, NotebookPen, Smartphone, SquareTerminal, Sticker } from "@/ui";

/** Generic app icons (no brands) around the hero, flying into Hari's sidebar on scroll. */
const STICKERS = [
  { id: "chat", icon: <MessageSquare />, tint: "var(--color-tint-blue)", rotate: -10, size: 76, at: "left-[-18px] top-[150px] lg:left-[2%]", stagger: 0 },
  { id: "terminal", icon: <SquareTerminal />, tint: "var(--color-tint-slate)", rotate: 8, size: 64, at: "left-[4%] top-[420px] lg:left-[7%]", stagger: 0.08 },
  { id: "tasks", icon: <CheckSquare />, tint: "var(--color-tint-purple)", rotate: -6, size: 70, at: "right-[-14px] top-[130px] lg:right-[3%]", stagger: 0.04 },
  { id: "browser", icon: <Globe />, tint: "var(--color-tint-teal)", rotate: 10, size: 60, at: "right-[6%] top-[400px]", stagger: 0.12 },
  { id: "notes", icon: <NotebookPen />, tint: "var(--color-tint-amber)", rotate: -4, size: 58, at: "left-[16%] top-[56px] hidden xl:block", stagger: 0.16 },
  { id: "phone", icon: <Smartphone />, tint: "var(--color-tint-green)", rotate: 6, size: 62, at: "right-[17%] top-[60px] hidden xl:block", stagger: 0.2 },
] as const;

export function HeroStickers(): ReactNode {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-0 hidden h-[640px] md:block">
      {STICKERS.map((s) => (
        <FlyIn key={s.id} className={`absolute ${s.at}`} stagger={s.stagger}>
          <Sticker icon={s.icon} tint={s.tint} rotate={s.rotate} size={s.size} />
        </FlyIn>
      ))}
    </div>
  );
}
