"use client";

import { type ReactNode, useDeferredValue, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { HariReleaseInfo } from "@/lib/releases";
import { GALLERY } from "@/sections/gallery/entries";
import { DEFAULT_VARIANTS, VariantScope } from "@/sections/variants/useVariant";
import { cn, GlidingTabs } from "@/ui";
import { ComponentSection, readView, type View } from "./ComponentSection";
import { NAMES } from "./names";
import { REPO_URL } from "./site";

type Tone = "light" | "dark";

const ALL = GALLERY.flatMap((g) => g.entries.map((e) => ({ entry: e, group: g })));
const RETIRED = ALL.filter((x) => x.entry.off).length;
const NUMBER = new Map(ALL.map((x, i) => [x.entry.id, i + 1]));

/** The section in the reading band (upper middle of the screen) is the active one. */
function useActive(): string | null {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      (items) => {
        for (const it of items) if (it.isIntersecting) setActive((it.target as HTMLElement).dataset.entry ?? null);
      },
      { rootMargin: "-25% 0px -70% 0px" },
    );
    document.querySelectorAll("[data-entry]").forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
  return active;
}

const subscribeNothing = (): (() => void) => () => {};

function useTone(): [Tone, (t: Tone) => void] {
  // The layout's first-paint script already set dark from the system; start from that.
  const system = useSyncExternalStore<Tone>(
    subscribeNothing,
    () => (document.documentElement.dataset.page === "dark" ? "dark" : "light"),
    () => "light",
  );
  const [picked, setPicked] = useState<Tone | null>(null);
  const tone = picked ?? system;
  useEffect(() => {
    // Until someone picks, the first-paint script's choice (the system theme) stays.
    if (!picked) return;
    const root = document.documentElement;
    if (picked === "dark") root.dataset.page = "dark";
    else delete root.dataset.page;
  }, [picked]);
  return [tone, setPicked];
}

function Sidebar({ active, tone, setTone }: { active: string | null; tone: Tone; setTone: (t: Tone) => void }): ReactNode {
  const [query, setQuery] = useState("");
  const q = useDeferredValue(query.trim().toLowerCase());
  const list = useRef<HTMLDivElement>(null);

  // Keep the active row in view inside the sidebar without moving the page.
  useEffect(() => {
    const box = list.current;
    const row = active ? box?.querySelector<HTMLElement>(`[data-row="${active}"]`) : null;
    if (!box || !row) return;
    const top = row.offsetTop - box.offsetTop;
    if (top < box.scrollTop + 48 || top > box.scrollTop + box.clientHeight - 96) {
      box.scrollTo({ top: top - box.clientHeight / 3, behavior: "smooth" });
    }
  }, [active]);

  const groups = useMemo(
    () =>
      GALLERY.map((g) => ({
        ...g,
        entries: g.entries.filter((e) => {
          if (!q) return true;
          const n = NAMES[e.id];
          return `${n.name} ${n.aka} ${e.plain} ${e.term}`.toLowerCase().includes(q);
        }),
      })).filter((g) => g.entries.length > 0),
    [q],
  );

  return (
    <aside className="murli hari-glass-blur fixed inset-y-0 left-0 z-40 hidden w-72 flex-col border-r border-hairline bg-pearl/70 lg:flex">
      <div className="px-5 pb-4 pt-6">
        <a href="#top" className="text-body font-semibold tracking-tight text-ink">
          Murli UI
        </a>
        <p className="mt-0.5 text-micro text-ink-3">
          {ALL.length} components · {RETIRED} retired
        </p>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Find a component"
          aria-label="Find a component"
          className="mt-4 w-full rounded-inner bg-ink/4 px-3 py-2 text-small text-ink ring-1 ring-ink/6 outline-none placeholder:text-ink-3 focus:ring-peacock/40"
        />
      </div>
      <div ref={list} data-lenis-prevent className="hari-no-scrollbar relative min-h-0 flex-1 overflow-y-auto px-3 pb-6">
        {groups.map((g) => (
          <nav key={g.id} aria-label={g.title} className="pb-4">
            <a href={`#${g.id}`} className="block px-2 pb-1 pt-2 text-micro font-medium text-ink-3 hover:text-ink">
              {g.title}
            </a>
            {g.entries.map((e) => {
              const on = e.id === active;
              return (
                <a
                  key={e.id}
                  href={`#${e.id}`}
                  data-row={e.id}
                  title={NAMES[e.id].aka}
                  aria-current={on ? "location" : undefined}
                  className={cn(
                    "flex items-center gap-2 rounded-chip px-2 py-1.5 text-small transition-colors duration-200",
                    on ? "bg-ink/6 text-ink" : "text-ink-2 hover:text-ink",
                    e.off && !on && "text-ink-3",
                  )}
                >
                  <span className="min-w-0 flex-1 truncate">{NAMES[e.id].name}</span>
                  {e.off ? <span aria-label="Retired" className="size-1.5 shrink-0 rounded-full bg-ink/20" /> : null}
                </a>
              );
            })}
          </nav>
        ))}
        {groups.length === 0 ? <p className="px-2 text-small text-ink-3">Nothing matches.</p> : null}
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-hairline px-5 py-3">
        <GlidingTabs
          options={[
            { id: "light", label: "Light" },
            { id: "dark", label: "Dark" },
          ]}
          value={tone}
          onChange={setTone}
          layoutId="murli-tone"
          ariaLabel="Colour"
          size="sm"
        />
        <a href={REPO_URL} className="text-small text-ink-2 hover:text-ink">
          GitHub
        </a>
      </div>
    </aside>
  );
}

/** Phones and tablets: a sticky bar with the groups, swiped sideways. */
function TopBar({ tone, setTone }: { tone: Tone; setTone: (t: Tone) => void }): ReactNode {
  return (
    <div className="murli hari-glass-blur sticky top-0 z-40 border-b border-hairline bg-pearl/80 lg:hidden">
      <div className="flex items-center justify-between gap-3 px-4 pt-3">
        <a href="#top" className="text-body font-semibold tracking-tight text-ink">
          Murli UI
        </a>
        <GlidingTabs
          options={[
            { id: "light", label: "Light" },
            { id: "dark", label: "Dark" },
          ]}
          value={tone}
          onChange={setTone}
          layoutId="murli-tone-top"
          ariaLabel="Colour"
          size="sm"
        />
      </div>
      <nav aria-label="Groups" className="hari-no-scrollbar flex gap-4 overflow-x-auto px-4 py-2.5 text-small text-ink-2">
        {GALLERY.map((g) => (
          <a key={g.id} href={`#${g.id}`} className="whitespace-nowrap hover:text-ink">
            {g.title}
          </a>
        ))}
      </nav>
    </div>
  );
}

const subscribeView = subscribeNothing;

/**
 * Murli UI: every component live, one section each, with its names and a
 * Visual | Code | Prompt for agents switch.
 */
export function Library({ release }: { release: HariReleaseInfo }): ReactNode {
  const active = useActive();
  const [shownTone, setBoth] = useTone();
  const initialView = useSyncExternalStore<View>(subscribeView, readView, () => "visual");

  return (
    <VariantScope value={{ ...DEFAULT_VARIANTS, page: shownTone === "dark" ? "dark" : "current" }}>
      <Sidebar active={active} tone={shownTone} setTone={setBoth} />
      <TopBar tone={shownTone} setTone={setBoth} />
      <main id="top" className="pb-40 lg:pl-72">
        <div className="mx-auto max-w-[88rem] px-4 sm:px-8">
          <header className="murli pb-6 pt-16 sm:pt-24">
            <h1 className="text-title font-semibold tracking-tight text-ink">Murli UI</h1>
            <p className="mt-4 max-w-[40rem] text-lead text-ink-2">
              Interface pieces with a premium feel, each one live. Switch any of them to its code, or to a prompt you can hand a
              coding agent.
            </p>
            <p className="mt-4 text-small text-ink-3">
              {ALL.length} components in {GALLERY.length} groups. {RETIRED} are marked retired and wait for review.
            </p>
          </header>
          {GALLERY.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-6 pt-20">
              <h2 id={`${g.id}-title`} className="murli border-b border-hairline pb-3 text-small font-medium text-ink-3">
                {g.title}
              </h2>
              {g.entries.map((e) => (
                <ComponentSection key={e.id} entry={e} group={g.title} index={NUMBER.get(e.id) ?? 0} release={release} initialView={initialView} />
              ))}
            </section>
          ))}
        </div>
      </main>
    </VariantScope>
  );
}
