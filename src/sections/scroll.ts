"use client";

import { useLenis } from "lenis/react";
import { useCallback } from "react";

/** Smooth-scroll to a section id (Lenis when on, native otherwise). `keepHash` leaves the URL as it is. */
export function useScrollToId(): (id: string, keepHash?: boolean) => void {
  const lenis = useLenis();
  return useCallback(
    (id: string, keepHash = false) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (lenis) lenis.scrollTo(el, { offset: -88 });
      else el.scrollIntoView({ behavior: "smooth", block: "start" });
      if (keepHash) return;
      history.replaceState(null, "", `#${id}`);
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    },
    [lenis],
  );
}
