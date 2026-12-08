"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { useReduced } from "../motion";

const FEATHERS = [-66, -44, -22, 0, 22, 44, 66];
const IDLE_MS = 12000;

/**
 * Hari's peacock, drawn in code. It sits in a page corner, its eyes follow the
 * pointer, it fans its tail when clicked or when any button sends
 * (the "hari:send" event), and it dozes after a while without input.
 * Transform and opacity only; static with reduced motion.
 */
export function PeacockMascot({ className }: { className?: string }): ReactNode {
  const reduced = useReduced();
  const root = useRef<HTMLDivElement>(null);
  const pupils = useRef<SVGGElement>(null);
  const [fanned, setFanned] = useState(false);
  const [asleep, setAsleep] = useState(false);

  useEffect(() => {
    let idle = window.setTimeout(() => setAsleep(true), IDLE_MS);
    let frame = 0;
    let px = 0;
    let py = 0;
    const wake = () => {
      setAsleep(false);
      window.clearTimeout(idle);
      idle = window.setTimeout(() => setAsleep(true), IDLE_MS);
    };
    const look = () => {
      frame = 0;
      const box = root.current?.getBoundingClientRect();
      if (!box || !pupils.current) return;
      const dx = px - (box.left + box.width / 2);
      const dy = py - (box.top + box.height * 0.4);
      const d = Math.hypot(dx, dy) || 1;
      const r = Math.min(2.4, d / 60);
      pupils.current.style.transform = `translate(${(dx / d) * r}px, ${(dy / d) * r}px)`;
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      wake();
      if (!reduced && !frame) frame = requestAnimationFrame(look);
    };
    let fanTimer = 0;
    const onSend = () => {
      wake();
      setFanned(true);
      window.clearTimeout(fanTimer);
      fanTimer = window.setTimeout(() => setFanned(false), 1400);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("keydown", wake);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("hari:send", onSend);
    return () => {
      window.clearTimeout(idle);
      window.clearTimeout(fanTimer);
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("keydown", wake);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("hari:send", onSend);
    };
  }, [reduced]);

  return (
    <div
      ref={root}
      role="img"
      aria-label="Hari's peacock"
      className={className}
      data-fanned={fanned || undefined}
      data-asleep={asleep || undefined}
      onClick={() => window.dispatchEvent(new Event("hari:send"))}
    >
      <svg viewBox="0 0 120 120" className="hari-peacock size-full overflow-visible">
        <g className="hari-peacock-tail">
          {FEATHERS.map((deg) => (
            <g key={deg} transform={`rotate(${deg} 60 92)`}>
              <path d="M60 92 C50 66 52 30 60 14 C68 30 70 66 60 92Z" fill="var(--color-peacock)" opacity="0.92" />
              <ellipse cx="60" cy="27" rx="6.4" ry="8.4" fill="#d9b54a" />
              <ellipse cx="60" cy="27.6" rx="4.4" ry="6" fill="#2f7fd6" />
              <ellipse cx="60" cy="28.4" rx="2.4" ry="3.4" fill="#16306e" />
            </g>
          ))}
        </g>
        <g className="hari-peacock-body">
          <path d="M60 104 C44 104 42 84 50 70 C54 62 66 62 70 70 C78 84 76 104 60 104Z" fill="#1d5fb8" />
          <path d="M56 66 C55 58 56 52 60 48 C64 52 65 58 64 66Z" fill="#2f7fd6" />
          <circle cx="60" cy="44" r="12" fill="#2f7fd6" />
          {[-9, 0, 9].map((x) => (
            <g key={x}>
              <path d={`M60 33 L${60 + x} 22`} stroke="#16306e" strokeWidth="1.2" strokeLinecap="round" />
              <circle cx={60 + x} cy="21" r="2" fill="var(--color-peacock-glow)" />
            </g>
          ))}
          <path d="M57.5 49 L60 54 L62.5 49Z" fill="#d9b54a" />
          <g className="hari-peacock-eyes">
            <circle cx="55" cy="43" r="3.6" fill="#fff" />
            <circle cx="65" cy="43" r="3.6" fill="#fff" />
            <g ref={pupils}>
              <circle cx="55" cy="43" r="1.8" fill="#11141a" />
              <circle cx="65" cy="43" r="1.8" fill="#11141a" />
            </g>
          </g>
          <g className="hari-peacock-lids" stroke="#11141a" strokeWidth="1.3" strokeLinecap="round" fill="none">
            <path d="M51.6 43.5 Q55 46 58.4 43.5" />
            <path d="M61.6 43.5 Q65 46 68.4 43.5" />
          </g>
        </g>
        <text className="hari-peacock-z" x="78" y="30" fontSize="11" fontWeight="600" fill="var(--color-ink-2)">
          z
        </text>
      </svg>
    </div>
  );
}