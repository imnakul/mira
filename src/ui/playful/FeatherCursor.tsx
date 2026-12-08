"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { useReduced } from "../motion";

/**
 * The Hari feather trails the pointer over the hero and buttons, tilting with
 * the movement, and wiggles on click. The normal cursor stays visible.
 * Off for touch screens and reduced motion.
 */
export function FeatherCursor(): ReactNode {
  const reduced = useReduced();
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return;
    const node = el.current;
    if (!node) return;
    let tx = -100;
    let ty = -100;
    let x = tx;
    let y = ty;
    let tilt = 0;
    let frame = 0;
    const tick = () => {
      const vx = tx - x;
      x += vx * 0.22;
      y += (ty - y) * 0.22;
      tilt += (Math.max(-28, Math.min(28, vx * 0.9)) - tilt) * 0.2;
      node.style.transform = `translate3d(${x + 14}px, ${y + 12}px, 0) rotate(${tilt - 18}deg)`;
      frame = Math.abs(vx) + Math.abs(ty - y) > 0.3 || Math.abs(tilt) > 0.3 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      const t = e.target as Element | null;
      const on = !!t?.closest?.("#top, .hari-btn");
      node.dataset.on = on ? "1" : "";
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onDown = () => {
      if (node.dataset.on !== "1") return;
      node.firstElementChild?.animate(
        [{ rotate: "0deg" }, { rotate: "-16deg" }, { rotate: "12deg" }, { rotate: "-6deg" }, { rotate: "0deg" }],
        { duration: 460, easing: "cubic-bezier(0.23, 1, 0.32, 1)" },
      );
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [reduced]);

  if (reduced) return null;
  return (
    <div ref={el} aria-hidden className="hari-feather-cursor">
      {/* eslint-disable-next-line @next/next/no-img-element -- 28px decorative follower */}
      <img src="/brand/hari-logo.png" alt="" width={28} height={28} />
    </div>
  );
}