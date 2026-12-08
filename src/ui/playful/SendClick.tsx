"use client";

import { type ReactNode, useEffect } from "react";
import { useReduced } from "../motion";

const DOTS = ["#3bb3ac", "#2f7fd6", "#d9b54a", "#3a9d5d", "#0e6e72"];

/**
 * Clicking any .hari-btn plays the composer's send: the icon flies out and
 * back, the label briefly reads "Downloading…" (or "Opening…"), and a small
 * burst of feather-coloured dots pops from the click. Fires "hari:send" so
 * the mascot can react. Renders nothing itself.
 */
export function SendClick(): ReactNode {
  const reduced = useReduced();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const btn = (e.target as Element | null)?.closest?.<HTMLAnchorElement>(".hari-btn");
      if (!btn) return;
      window.dispatchEvent(new Event("hari:send"));
      const label = btn.querySelector<HTMLElement>(".hari-btn-label");
      const href = btn.getAttribute("href") ?? "";
      const isDownload = btn.hasAttribute("download") || /releases|\.exe|\.apk|download/i.test(href);
      btn.dataset.sent = "1";
      if (label) label.dataset.sentText = isDownload ? "Downloading…" : "Opening…";
      window.setTimeout(() => {
        delete btn.dataset.sent;
        if (label) delete label.dataset.sentText;
      }, 1500);
      if (reduced) return;
      const layer = document.createElement("div");
      layer.setAttribute("aria-hidden", "true");
      layer.className = "hari-burst";
      layer.style.left = `${e.clientX}px`;
      layer.style.top = `${e.clientY}px`;
      document.body.appendChild(layer);
      const n = 12;
      for (let i = 0; i < n; i++) {
        const dot = document.createElement("span");
        dot.style.background = DOTS[i % DOTS.length];
        layer.appendChild(dot);
        const a = (i / n) * Math.PI * 2 + Math.random() * 0.4;
        const d = 26 + Math.random() * 22;
        dot.animate(
          [
            { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
            { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d}px)) scale(0.4)`, opacity: 0 },
          ],
          { duration: 620, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "forwards" },
        );
      }
      window.setTimeout(() => layer.remove(), 700);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [reduced]);

  return null;
}