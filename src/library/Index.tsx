"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { type ReactNode, useState } from "react";
import { PauseButton } from "@/ui";
import { Grainient } from "@/ui/backgrounds/Grainient";
import { useReduced } from "@/ui/motion";
import { GROUPS, href, ITEMS } from "./catalog";
import { REPO_URL } from "./site";
import { usePageTone } from "./Shell";

const LIVE = ITEMS.filter((x) => !x.off);
const RESEARCHED = ITEMS.filter((x) => x.researched).length;
const FIRST = LIVE[0] ?? ITEMS[0];

/**
 * The logo's colours (peach, cream, teal, deep teal) as a moving grain gradient. The first colour sits
 * bottom-left, under the text, so it's the page colour in each mode; the bright end sits top-right.
 * Mirrors .mira-stage in library.css (the still fallback without WebGL2).
 */
const STAGE_COLORS = {
  light: ["#f5f6f7", "#e6f3f1", "#a9e0dc", "#5fc3bf", "#f6c08a", "#fbe4cd"],
  dark: ["#1d2024", "#18363c", "#1f6a70", "#3cb0ad", "#dc9d64", "#efdcc8"],
};

const FACTS = [
  { value: `${LIVE.length}`, label: "components, each live on its own page" },
  { value: `${GROUPS.length}`, label: "groups, from controls to whole sections" },
  { value: `${RESEARCHED}`, label: "backed by research on why they work" },
];

/** The home page: a short note about Mira on the logo's moving gradient. Components open from the sidebar. */
export function Index(): ReactNode {
  const tone = usePageTone();
  const reduced = useReduced();
  const [paused, setPaused] = useState(false);

  return (
    <main id="top" className="mira p-3 sm:p-4">
      <section
        aria-labelledby="mira-title"
        className="mira-stage relative isolate flex min-h-[calc(100dvh-5.5rem)] flex-col justify-end overflow-hidden rounded-tile ring-1 ring-hairline lg:min-h-[calc(100dvh-2rem)]"
      >
        <Grainient
          aria-hidden
          className="absolute! inset-0 -z-20"
          colors={STAGE_COLORS[tone]}
          angle={50}
          speed={paused ? 0 : 0.55}
          flow={0.7}
          silk={0.4}
          grainAmount={0.06}
          grainAnimated={!paused}
          clickSwirl={false}
        />
        <div aria-hidden className="mira-stage-scrim absolute inset-0 -z-10" />

        <div className="max-w-[44rem] px-6 pb-10 pt-24 sm:px-12 sm:pb-14">
          <h1 id="mira-title" className="mira-head flex items-center gap-3 text-display font-semibold text-ink">
            <Image src="/brand/mira-logo.png" width={200} height={200} sizes="100px" quality={90} alt="" priority className="size-[1.15em] shrink-0" />
            Mira
          </h1>
          <p className="mira-head mt-5 text-lead text-ink-2">
            Interface pieces with a premium feel, made to be taken. Each one runs live on its own page, next to its code and a
            prompt you can hand to Claude Code, Codex or Cursor.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={href(FIRST)}
              className="hari-press inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-small font-medium text-pearl transition-transform duration-150"
            >
              Browse components
              <ArrowRight className="size-4" />
            </Link>
            <a
              href={REPO_URL}
              className="hari-press inline-flex items-center rounded-full bg-pearl/60 px-5 py-2.5 text-small font-medium text-ink ring-1 ring-ink/10 transition-transform duration-150 hover:bg-pearl/80"
            >
              GitHub
            </a>
          </div>
          <ul className="mt-12 grid max-w-[36rem] gap-x-8 gap-y-4 border-t border-ink/10 pt-6 sm:grid-cols-3">
            {FACTS.map((f) => (
              <li key={f.label}>
                <span className="block text-section font-semibold tabular-nums text-ink">{f.value}</span>
                <span className="mt-1 block text-small text-ink-2">{f.label}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-micro text-ink-3">Free and open source (MIT). Our own work is marked Source GKK.</p>
        </div>

        {reduced ? null : (
          <PauseButton
            paused={paused}
            onToggle={() => setPaused((p) => !p)}
            label="the background"
            tone={tone === "dark" ? "dark" : "light"}
            className="absolute bottom-4 right-4"
          />
        )}
      </section>
    </main>
  );
}
