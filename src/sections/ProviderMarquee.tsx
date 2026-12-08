"use client";

import * as m from "motion/react-m";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { HARI_PROVIDERS, type HariProvider } from "@/data/providers";
import { Marquee, PauseButton, ProviderMark, cn } from "@/ui";
import { useInView, useReduced } from "@/ui/motion";
import { useVariant } from "./variants/useVariant";

/**
 * One logo: mark + name in a single muted ink tone (the mark is flattened to a
 * silhouette so colour logos and line marks read as one set). Colour returns on hover.
 */
function Logo({ p, small }: { p: HariProvider; small?: boolean }): ReactNode {
  return (
    <div
      className={cn(
        "group flex shrink-0 items-center gap-2.5 text-ink opacity-45 transition-opacity duration-200 hover:opacity-100",
        small ? "px-6 md:px-8" : "px-8 md:px-11",
      )}
    >
      <span className="hari-mono-mark inline-flex">
        <ProviderMark id={p.id} name={p.name} size={small ? 20 : 24} />
      </span>
      <span className={cn("whitespace-nowrap font-display font-semibold tracking-[-0.02em]", small ? "text-body" : "text-lead")}>
        {p.name}
      </span>
    </div>
  );
}

const COUNT = HARI_PROVIDERS.length;
const TITLE = "Works with the coding agents you already pay for";

/**
 * The agents strip under the hero. Float is final; the others are retired (gallery only).
 * `strip` picks the layout:
 * float (the first build, a bare ticker), tray (a glass bar tucked under the hero
 * window), side (the label on the left, the ticker floating beside it, no card), card (a white bento card), picker (the app's agent picker), grid (every
 * logo still, with the count) or cta (moves into the hero, under the downloads).
 */
export function ProviderMarquee(): ReactNode {
  const strip = useVariant("strip");
  if (strip === "cta") return null;
  if (strip === "tray") return <StripTray />;
  if (strip === "side") return <StripSide />;
  if (strip === "card") return <StripCard />;
  if (strip === "picker") return <StripPicker />;
  if (strip === "grid") return <StripGrid />;
  return <StripFloat />;
}

/** Float: the title above a bare ticker, on a soft full-width band (no card, no borders). */
function StripFloat(): ReactNode {
  return (
    <section aria-labelledby="providers-title" className="hari-band relative mb-20 bg-pearl-3/50 py-10 md:mb-28 md:py-12">
      <p id="providers-title" className="px-6 text-center text-body text-balance text-ink-3">
        {TITLE}
      </p>
      <div className="hari-container mt-7">
        <Marquee label="Supported agents" duration={70}>
          {HARI_PROVIDERS.map((p) => (
            <Logo key={p.id} p={p} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}

/** A glass bar pulled up under the hero window: the label on the left, the ticker inside. */
function StripTray(): ReactNode {
  return (
    <section aria-labelledby="providers-title" className="relative z-10 -mt-10 pb-20 md:-mt-16 md:pb-28">
      <div className="hari-container">
        <div className="hari-liquid flex flex-col items-stretch gap-3 rounded-tile py-4 md:flex-row md:items-center md:gap-0 md:py-3">
          <p id="providers-title" className="shrink-0 px-6 text-center text-small text-ink-3 md:border-r md:border-hairline md:text-left">
            Works with {COUNT} agents
            <span className="hidden md:block">you already pay for</span>
          </p>
          <Marquee label="Supported agents" duration={60} className="min-w-0 flex-1">
            {HARI_PROVIDERS.map((p) => (
              <Logo key={p.id} p={p} small />
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}

/**
 * Label on the left, logos floating beside it, on a soft full-width band with no borders
 * (a shade off the canvas in both modes): the common "trusted by" row.
 */
function StripSide(): ReactNode {
  return (
    <section aria-labelledby="providers-title" className="relative mb-20 bg-pearl-3/50 py-10 md:mb-28 md:py-12">
      <div className="hari-container flex flex-col items-stretch gap-6 md:flex-row md:items-center md:gap-10">
        <p id="providers-title" className="shrink-0 text-center text-body text-ink-3 md:w-56 md:text-left">
          <span className="font-display font-semibold text-ink">Works with your subscriptions</span>
          <span className="block">the agents you already pay for</span>
        </p>
        <Marquee label="Supported agents" duration={60} className="min-w-0 flex-1">
          {HARI_PROVIDERS.map((p) => (
            <Logo key={p.id} p={p} small />
          ))}
        </Marquee>
      </div>
    </section>
  );
}

/** The same white card as the bento tiles, title inside, ticker fading at the card's edges. */
function StripCard(): ReactNode {
  return (
    <section aria-labelledby="providers-title" className="relative pb-20 md:pb-28">
      <div className="hari-container">
        <div className="hari-tile overflow-hidden py-8 md:py-10">
          <p id="providers-title" className="px-6 text-center text-body text-balance text-ink-3">
            {TITLE}
          </p>
          <Marquee label="Supported agents" duration={70} className="mt-7">
            {HARI_PROVIDERS.map((p) => (
              <Logo key={p.id} p={p} />
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}

/**
 * The app's agent picker: every mark in one glass pill, a fill gliding from agent to
 * agent with its name beside it. Stops for good once the visitor picks one.
 */
function StripPicker(): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { threshold: 0.3 });
  const reduce = useReduced();
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const running = inView && !held && !reduce;
  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => setIndex((i) => (i + 1) % COUNT), 2200);
    return () => window.clearInterval(t);
  }, [running]);
  const active = HARI_PROVIDERS[index];
  return (
    <section aria-labelledby="providers-title" className="relative pb-20 pt-2 md:pb-28">
      <div ref={ref} className="hari-container flex flex-col items-center">
        <p id="providers-title" className="px-6 text-center text-body text-balance text-ink-3">
          Pick any of {COUNT} agents, per chat. Your own logins, no markup.
        </p>
        <div className="mt-8 flex items-center gap-3">
          <div role="radiogroup" aria-label="Supported agents" className="hari-liquid flex flex-wrap justify-center gap-0.5 rounded-tile p-1.5">
            {HARI_PROVIDERS.map((p, i) => (
              <button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={i === index}
                aria-label={p.name}
                title={p.name}
                onClick={() => {
                  setIndex(i);
                  setHeld(true);
                }}
                className="group relative grid size-10 place-items-center rounded-inner"
              >
                {i === index ? <m.span layoutId="strip-picker-fill" className="hari-tile absolute inset-0 rounded-inner" transition={{ type: "spring", duration: 0.4, bounce: 0 }} /> : null}
                <span className={cn("relative inline-flex transition-opacity duration-200", i === index ? "opacity-100" : "hari-mono-mark opacity-45 group-hover:opacity-100")}>
                  <ProviderMark id={p.id} name={p.name} size={20} />
                </span>
              </button>
            ))}
          </div>
          {!reduce && !held ? <PauseButton paused={!running} onToggle={() => setHeld(true)} label="Stop cycling agents" tone="light" /> : null}
        </div>
        <p aria-live="polite" className="mt-4 font-display text-lead font-semibold tracking-[-0.02em] text-ink">
          {active.name}
        </p>
      </div>
    </section>
  );
}

/** Research pick: every logo visible at once, still, with the count. */
function StripGrid(): ReactNode {
  return (
    <section aria-labelledby="providers-title" className="relative pb-20 pt-2 md:pb-28">
      <div className="hari-container">
        <p id="providers-title" className="px-6 text-center text-body text-balance text-ink-3">
          Works with {COUNT} coding agents you already pay for
        </p>
        <ul aria-label="Supported agents" className="mx-auto mt-10 flex max-w-[64rem] flex-wrap justify-center gap-y-5">
          {HARI_PROVIDERS.map((p) => (
            <li key={p.id}>
              <Logo p={p} small />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Research pick, inside the hero: the marks right under the downloads (first screen). */
export function HeroAgentsRow({ className }: { className?: string }): ReactNode {
  const shown = HARI_PROVIDERS.slice(0, 4).map((p) => p.name);
  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <ul aria-label="Supported agents" className="flex flex-wrap justify-center gap-4">
        {HARI_PROVIDERS.map((p) => (
          <li key={p.id} title={p.name} className="group inline-flex opacity-45 transition-opacity duration-200 hover:opacity-100">
            <span className="hari-mono-mark inline-flex">
              <ProviderMark id={p.id} name={p.name} size={20} />
            </span>
          </li>
        ))}
      </ul>
      <p className="text-small text-ink-3">
        Works with {shown.join(", ")} and {COUNT - shown.length} more
      </p>
    </div>
  );
}
