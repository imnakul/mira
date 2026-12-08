"use client";

import { useLenis } from "lenis/react";
import { type ReactNode, type RefObject, useCallback, useDeferredValue, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { HariReleaseInfo } from "@/lib/releases";
import { GALLERY } from "@/sections/gallery/entries";
import { DEFAULT_VARIANTS, VariantScope } from "@/sections/variants/useVariant";
import { cn, GlidingTabs } from "@/ui";
import { ComponentSection, readView, type View } from "./ComponentSection";
import { GKK, NAMES, TAGS } from "./names";
import { RESEARCH } from "./research";
import { REPO_URL } from "./site";

type Tone = "light" | "dark";

const ALL = GALLERY.flatMap((g) => g.entries.map((e) => ({ entry: e, group: g })));
const RETIRED = ALL.filter((x) => x.entry.off).length;
const NUMBER = new Map(ALL.map((x, i) => [x.entry.id, i + 1]));
const RESEARCHED = ALL.filter((x) => RESEARCH[x.entry.id]).length;
/** "research" first: it's the filter people most want. */
const FILTERS = ["research", ...TAGS];

/** Everything a search can match for one component: names, description, group, tags, source, status, research. */
const HAYSTACK = new Map(
  ALL.map(({ entry: e, group: g }) => {
    const n = NAMES[e.id];
    const found = RESEARCH[e.id] ?? [];
    const text = [
      n.name,
      n.aka,
      e.term,
      e.plain,
      g.title,
      n.tags.join(" "),
      (n.source ?? GKK).name,
      e.off ? "retired" : "in use",
      found.length ? "research backed why it works" : "",
      ...found.map((f) => `${f.title} ${f.text}`),
    ];
    return [e.id, text.join(" ").toLowerCase()];
  }),
);

interface Filter {
  query: string;
  tag: string | null;
}

/** Every word of the query must appear somewhere, in any order. */
function matches(id: string, f: Filter): boolean {
  if (f.tag === "research" && !RESEARCH[id]) return false;
  if (f.tag && f.tag !== "research" && !NAMES[id].tags.includes(f.tag)) return false;
  const hay = HAYSTACK.get(id) ?? "";
  return f.query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((w) => hay.includes(w));
}

function useFiltered(f: Filter): typeof GALLERY {
  return useMemo(
    () => GALLERY.map((g) => ({ ...g, entries: g.entries.filter((e) => matches(e.id, f)) })).filter((g) => g.entries.length > 0),
    [f],
  );
}

/** "/" focuses the search box, like most docs sites. */
function useSlashFocus(input: RefObject<HTMLInputElement | null>): void {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key !== "/" || e.metaKey || e.ctrlKey || t.closest("input, textarea, [contenteditable]")) return;
      if (!input.current?.offsetParent) return;
      e.preventDefault();
      input.current.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [input]);
}

function SearchBox({ value, onChange, slash }: { value: string; onChange: (v: string) => void; slash?: boolean }): ReactNode {
  const ref = useRef<HTMLInputElement>(null);
  useSlashFocus(ref);
  return (
    <div className="relative">
      <input
        ref={slash ? ref : undefined}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search names, tags, sources"
        aria-label="Search components by name, plain words, tag, source or research"
        className="w-full rounded-inner bg-ink/4 px-3 py-2 pr-8 text-small text-ink ring-1 ring-ink/6 outline-none placeholder:text-ink-3 focus:ring-peacock/40"
      />
      {slash ? (
        <kbd aria-hidden className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded-chip px-1.5 font-code text-micro text-ink-3 ring-1 ring-ink/10">
          /
        </kbd>
      ) : null}
    </div>
  );
}

/** The tag chips: one picked at a time, picking it again clears it. */
function TagRow({ tag, setTag }: { tag: string | null; setTag: (t: string | null) => void }): ReactNode {
  return (
    <ul aria-label="Filter by tag" className="flex flex-wrap gap-1.5">
      {FILTERS.map((t) => {
        const on = t === tag;
        return (
          <li key={t}>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => setTag(on ? null : t)}
              className={cn(
                "rounded-chip px-2.5 py-1 text-micro transition-[transform,background-color,color] duration-150 active:scale-97",
                on ? "bg-ink text-pearl" : t === "research" ? "bg-peacock/10 text-peacock hover:bg-peacock/15" : "bg-ink/4 text-ink-2 hover:text-ink",
              )}
            >
              {t === "research" ? `Backed by research · ${RESEARCHED}` : t}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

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

function Sidebar({
  active,
  tone,
  setTone,
  query,
  setQuery,
  groups,
}: {
  active: string | null;
  tone: Tone;
  setTone: (t: Tone) => void;
  query: string;
  setQuery: (q: string) => void;
  groups: typeof GALLERY;
}): ReactNode {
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

  return (
    <aside className="murli hari-glass-blur fixed inset-y-0 left-0 z-40 hidden w-72 flex-col border-r border-hairline bg-pearl/70 lg:flex">
      <div className="px-5 pb-4 pt-6">
        <a href="#top" className="text-body font-semibold tracking-tight text-ink">
          Murli UI
        </a>
        <p className="mt-0.5 text-micro text-ink-3">
          {ALL.length} components · {RETIRED} retired
        </p>
        <div className="mt-4">
          <SearchBox value={query} onChange={setQuery} slash />
        </div>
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
function TopBar({ tone, setTone, query, setQuery }: { tone: Tone; setTone: (t: Tone) => void; query: string; setQuery: (q: string) => void }): ReactNode {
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
      <div className="px-4 pt-3">
        <SearchBox value={query} onChange={setQuery} />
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
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<string | null>(null);
  const deferredQuery = useDeferredValue(query.trim());
  const filter = useMemo<Filter>(() => ({ query: deferredQuery, tag }), [deferredQuery, tag]);
  const groups = useFiltered(filter);
  const shown = groups.reduce((n, g) => n + g.entries.length, 0);
  const filtering = Boolean(filter.query || filter.tag);

  // A new search starts from the top of the results, not halfway down a shorter page.
  const lenis = useLenis();
  const results = useRef<HTMLDivElement>(null);
  const lastFilter = useRef(filter);
  useEffect(() => {
    if (lastFilter.current === filter) return;
    lastFilter.current = filter;
    const top = (results.current?.getBoundingClientRect().top ?? 0) + window.scrollY - 24;
    if (window.scrollY <= top) return;
    if (lenis) lenis.scrollTo(top, { immediate: true });
    else window.scrollTo({ top });
  }, [filter, lenis]);

  const pickTag = useCallback((t: string) => setTag((cur) => (cur === t ? null : t)), []);

  return (
    <VariantScope value={{ ...DEFAULT_VARIANTS, page: shownTone === "dark" ? "dark" : "current" }}>
      <Sidebar active={active} tone={shownTone} setTone={setBoth} query={query} setQuery={setQuery} groups={groups} />
      <TopBar tone={shownTone} setTone={setBoth} query={query} setQuery={setQuery} />
      <main id="top" className="pb-40 lg:pl-72">
        <div className="mx-auto max-w-[88rem] px-4 sm:px-8">
          <header className="murli pb-6 pt-16 sm:pt-24">
            <h1 className="text-title font-semibold tracking-tight text-ink">Murli UI</h1>
            <p className="mt-4 max-w-[40rem] text-lead text-ink-2">
              Interface pieces with a premium feel, each one live. Switch any of them to its code, or to a prompt you can hand a
              coding agent.
            </p>
            <p className="mt-4 text-small text-ink-3">
              {ALL.length} components in {GALLERY.length} groups. {RETIRED} are marked retired and wait for review. Our own
              work is marked Source GKK.
            </p>
            <div className="mt-8">
              <TagRow tag={tag} setTag={setTag} />
            </div>
          </header>
          <div ref={results} aria-live="polite" className="murli min-h-6 text-small text-ink-3">
            {filtering ? (
              <p className="flex flex-wrap items-center gap-x-3">
                <span>
                  {shown} of {ALL.length} match
                  {filter.tag ? <> the tag “{filter.tag === "research" ? "Backed by research" : filter.tag}”</> : null}
                  {filter.query ? <> “{filter.query}”</> : null}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setTag(null);
                  }}
                  className="text-ink-2 underline decoration-ink/20 underline-offset-2 hover:text-ink"
                >
                  Clear
                </button>
              </p>
            ) : null}
            {filtering && shown === 0 ? <p className="mt-6 text-body text-ink-2">Nothing matches. Try a plain word, like “glass” or “tabs”.</p> : null}
          </div>
          {groups.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-6 pt-20">
              <h2 id={`${g.id}-title`} className="murli border-b border-hairline pb-3 text-small font-medium text-ink-3">
                {g.title}
              </h2>
              {g.entries.map((e) => (
                <ComponentSection
                  key={e.id}
                  entry={e}
                  group={g.title}
                  index={NUMBER.get(e.id) ?? 0}
                  release={release}
                  initialView={initialView}
                  onTag={pickTag}
                />
              ))}
            </section>
          ))}
        </div>
      </main>
    </VariantScope>
  );
}
