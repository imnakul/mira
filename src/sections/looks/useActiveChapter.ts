"use client";

import { useEffect, useState } from "react";
import { CHAPTERS, type ChapterId } from "@/data/landing";

/**
 * The chapter in the middle band of the screen, or null above the first one.
 * Watches each chapter's element by id (every layout keeps those ids).
 */
export function useActiveChapter(deps: unknown = null): ChapterId | null {
  const [active, setActive] = useState<ChapterId | null>(null);
  useEffect(() => {
    const els = CHAPTERS.map((c) => document.getElementById(c.id)).filter((el): el is HTMLElement => el !== null);
    if (els.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id as ChapterId);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const el of els) io.observe(el);
    return () => io.disconnect();
  }, [deps]);
  return active;
}
