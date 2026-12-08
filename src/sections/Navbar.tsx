"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { type ReactNode, useEffect, useState } from "react";
import { Button, cn, Download, HariEmblem, X } from "@/ui";

const LINKS = [
  { href: "/features", label: "Features" },
  { href: "/changelog", label: "Changelog" },
  { href: "/#faq", label: "FAQ" },
] as const;

function MenuIcon(): ReactNode {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden fill="none">
      <path d="M2.5 5.5h11M2.5 10.5h11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Glass bar that stays at the top. The ring beside the name is Hari's working
 * ring, filling as you read down the page. 960px wide on a laptop; `wide` is the first
 * full-content width (1240px). `inline` drops the fixed position, for the gallery.
 */
export function Navbar({ version, wide = false, inline = false }: { version?: string; wide?: boolean; inline?: boolean }): ReactNode {
  const width = wide ? "max-w-[1240px]" : "max-w-[960px]";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={cn(inline ? "relative" : "fixed inset-x-0 top-0 z-50", "px-3 pt-3 sm:px-5")}>
      <nav
        aria-label="Main"
        className={cn("hari-chrome mx-auto flex h-14 items-center justify-between gap-3 rounded-chrome pl-3 pr-2 sm:pl-4", width)}
      >
        <Link href="/" className="hari-press inline-flex items-center gap-2.5 rounded-chip py-1 pr-2">
          <HariEmblem size={28} priority />
          <span className="inline-flex items-baseline gap-2">
            <span className="font-display text-lead font-semibold tracking-[-0.02em] text-ink">Hari</span>
            {version ? <span className="hidden text-micro tabular-nums text-ink-3 sm:inline">v{version}</span> : null}
          </span>
        </Link>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                {...("external" in l ? { target: "_blank", rel: "noreferrer" } : {})}
                className="rounded-chip px-3 py-1.5 text-micro font-semibold uppercase tracking-[0.08em] text-ink-2 transition-colors duration-200 hover:bg-ink/5 hover:text-ink"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <Button href="/#download" icon={<Download />}>
            Download
          </Button>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="hari-press inline-flex size-10 items-center justify-center rounded-inner text-ink-2 hover:bg-ink/5 lg:hidden"
          >
            {open ? <X size={16} /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0, transform: "translateY(-6px) scale(0.98)" }}
            animate={{ opacity: 1, transform: "translateY(0px) scale(1)" }}
            exit={{ opacity: 0, transform: "translateY(-6px) scale(0.98)" }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className={cn("hari-chrome mx-auto mt-2 origin-top rounded-chrome p-2 lg:hidden", width)}
          >
            <ul>
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    {...("external" in l || l.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    className={cn("block rounded-inner px-4 py-3 text-small font-semibold uppercase tracking-[0.08em] text-ink hover:bg-ink/5")}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </m.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
