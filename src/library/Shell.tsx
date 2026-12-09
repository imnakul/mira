"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  createContext,
  type ReactNode,
  type RefObject,
  use,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { DEFAULT_VARIANTS, VariantScope } from "@/sections/variants/useVariant";
import { cn, GlidingTabs } from "@/ui";
import { GROUPS, href, type Item, ITEMS } from "./catalog";
import { TAGS } from "./names";
import { RESEARCH } from "./research";
import { REPO_URL } from "./site";

type Tone = "light" | "dark";

export const RETIRED = ITEMS.filter((x) => x.off).length;

/** Everything a search can match for one component: names, description, group, tags, source, status, research. */
const HAYSTACK = new Map(
  ITEMS.map((x) => {
    const found = RESEARCH[x.id] ?? [];
    const text = [
      x.name,
      x.aka,
      x.term,
      x.plain,
      x.groupTitle,
      x.tags.join(" "),
      x.source.name,
      x.off ? "retired" : "in use",
      found.length ? "research backed why it works" : "",
      ...found.map((f) => `${f.title} ${f.text}`),
    ];
    return [x.id, text.join(" ").toLowerCase()];
  }),
);

export interface Filter {
  query: string;
  tag: string | null;
}

/** Every word of the query must appear somewhere, in any order. */
function matches(x: Item, f: Filter): boolean {
  if (f.tag === "research" && !x.researched) return false;
  if (f.tag && f.tag !== "research" && !x.tags.includes(f.tag)) return false;
  const hay = HAYSTACK.get(x.id) ?? "";
  return f.query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((w) => hay.includes(w));
}

export interface Group {
  id: string;
  title: string;
  items: Item[];
}

const ALL_GROUPS: Group[] = GROUPS.map((g) => ({ ...g, items: ITEMS.filter((x) => x.group === g.id) }));

interface SearchState {
  query: string;
  setQuery: (q: string) => void;
  tag: string | null;
  setTag: (t: string | null) => void;
  filter: Filter;
  groups: Group[];
  shown: number;
}

const Search = createContext<SearchState | null>(null);

/** The search box and tag filter, shared by the sidebar and the index page, kept across pages. */
export function useSearch(): SearchState {
  const s = use(Search);
  if (!s) throw new Error("useSearch needs <Shell>");
  return s;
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

function SearchBox({ slash }: { slash?: boolean }): ReactNode {
  const { query, setQuery } = useSearch();
  const ref = useRef<HTMLInputElement>(null);
  useSlashFocus(ref);
  return (
    <div className="relative">
      <input
        ref={slash ? ref : undefined}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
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

const RESEARCHED = ITEMS.filter((x) => x.researched).length;
/** "research" first: it's the filter people most want. */
const FILTERS = ["research", ...TAGS];

/** The tag chips under the search: one picked at a time, picking it again clears it. One row, swiped sideways. */
function TagRow(): ReactNode {
  const { tag, setTag } = useSearch();
  return (
    <ul aria-label="Filter by tag" className="hari-no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 py-0.5">
      {FILTERS.map((t) => {
        const on = t === tag;
        return (
          <li key={t} className="shrink-0">
            <button
              type="button"
              aria-pressed={on}
              onClick={() => setTag(on ? null : t)}
              className={cn(
                "whitespace-nowrap rounded-chip px-2.5 py-1 text-micro transition-[transform,background-color,color] duration-150 active:scale-97",
                on ? "bg-ink text-pearl" : t === "research" ? "bg-peacock/10 text-peacock hover:bg-peacock/15" : "bg-ink/4 text-ink-2 hover:text-ink",
              )}
            >
              {t === "research" ? `Research · ${RESEARCHED}` : t}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

const subscribeNothing = (): (() => void) => () => {};

const ToneContext = createContext<Tone>("light");

/** The colour the library is showing (light or the soft dark), for pieces that pick colours in JS. */
export function usePageTone(): Tone {
  return use(ToneContext);
}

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

function ToneSwitch({ tone, setTone, id }: { tone: Tone; setTone: (t: Tone) => void; id: string }): ReactNode {
  return (
    <GlidingTabs
      options={[
        { id: "light", label: "Light" },
        { id: "dark", label: "Dark" },
      ]}
      value={tone}
      onChange={setTone}
      layoutId={id}
      ariaLabel="Colour"
      size="sm"
    />
  );
}

/** The slug of the component page being shown, or null on the index. */
function useCurrentSlug(): string | null {
  const path = usePathname();
  return path?.startsWith("/components/") ? path.slice("/components/".length) : null;
}

/** The Mira logo and name, linking home. */
function Brand(): ReactNode {
  return (
    <Link href="/" className="mira-head inline-flex items-center gap-2 text-body font-semibold tracking-tight text-ink">
      <Image src="/brand/mira-logo.png" width={26} height={26} quality={90} alt="" priority />
      Mira
    </Link>
  );
}

/** Every component, grouped, filtered by the shared search and tag. Used by the sidebar and the phone drawer. */
function ComponentList({ current, onPick }: { current: string | null; onPick?: () => void }): ReactNode {
  const { groups } = useSearch();
  return (
    <>
      {groups.map((g) => (
        <nav key={g.id} aria-label={g.title} className="pb-4">
          <p className="mira-group px-2 pb-1 pt-2 text-micro font-medium text-ink-3">{g.title}</p>
          {g.items.map((x) => {
            const on = x.slug === current;
            return (
              <Link
                key={x.id}
                href={href(x)}
                onClick={onPick}
                data-row={x.slug}
                title={x.aka}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "flex items-center gap-2 rounded-chip px-2 py-1.5 text-small transition-colors duration-200",
                  on ? "bg-ink/6 text-ink" : "text-ink-2 hover:text-ink",
                  x.off && !on && "text-ink-3",
                )}
              >
                <span className="min-w-0 flex-1 truncate">{x.name}</span>
                {x.researched ? <span aria-label="Backed by research" className="size-1.5 shrink-0 rounded-full bg-peacock/60" /> : null}
                {x.off ? <span aria-label="Retired" className="size-1.5 shrink-0 rounded-full bg-ink/20" /> : null}
              </Link>
            );
          })}
        </nav>
      ))}
      {groups.length === 0 ? <p className="px-2 text-small text-ink-3">Nothing matches. Try a plain word, like “glass” or “tabs”.</p> : null}
    </>
  );
}

function Sidebar({ tone, setTone }: { tone: Tone; setTone: (t: Tone) => void }): ReactNode {
  const current = useCurrentSlug();
  const list = useRef<HTMLDivElement>(null);

  // Keep the open component's row in view inside the sidebar without moving the page.
  useEffect(() => {
    const box = list.current;
    const row = current ? box?.querySelector<HTMLElement>(`[data-row="${current}"]`) : null;
    if (!box || !row) return;
    const top = row.offsetTop - box.offsetTop;
    if (top < box.scrollTop + 48 || top > box.scrollTop + box.clientHeight - 96) box.scrollTo({ top: top - box.clientHeight / 3 });
  }, [current]);

  return (
    <aside className="mira hari-glass-blur fixed inset-y-0 left-0 z-40 hidden w-72 flex-col border-r border-hairline bg-pearl/70 lg:flex">
      <div className="px-5 pb-3 pt-6">
        <Brand />
        <p className="mt-1 text-micro text-ink-3">
          {ITEMS.length} components · {RETIRED} retired
        </p>
        <div className="mt-4">
          <SearchBox slash />
        </div>
        <div className="mt-2.5">
          <TagRow />
        </div>
      </div>
      <div ref={list} data-lenis-prevent className="hari-no-scrollbar relative min-h-0 flex-1 overflow-y-auto px-3 pb-6">
        <ComponentList current={current} />
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-hairline px-5 py-3">
        <ToneSwitch tone={tone} setTone={setTone} id="mira-tone" />
        <a href={REPO_URL} className="text-small text-ink-2 hover:text-ink">
          GitHub
        </a>
      </div>
    </aside>
  );
}

/** Phones and tablets: a sticky bar with the logo, colour switch and a Components button that opens the list. */
function TopBar({ tone, setTone }: { tone: Tone; setTone: (t: Tone) => void }): ReactNode {
  const path = usePathname();
  const current = useCurrentSlug();
  // Open on one page only: following a link closes it without an effect.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn !== null && openOn === path;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenOn(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="mira hari-glass-blur sticky top-0 z-40 border-b border-hairline bg-pearl/80 lg:hidden">
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <Brand />
        <div className="flex items-center gap-2">
          <ToneSwitch tone={tone} setTone={setTone} id="mira-tone-top" />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mira-drawer"
            onClick={() => setOpenOn(open ? null : path)}
            className="hari-press inline-flex items-center gap-1.5 rounded-chip bg-ink/4 px-2.5 py-1.5 text-small text-ink-2 ring-1 ring-ink/6 hover:text-ink"
          >
            {open ? <X className="size-3.5" /> : <Menu className="size-3.5" />}
            Components
          </button>
        </div>
      </div>
      {open ? (
        <div id="mira-drawer" data-lenis-prevent className="hari-no-scrollbar max-h-[75dvh] overflow-y-auto border-t border-hairline px-4 pb-4 pt-3">
          <SearchBox />
          <div className="mt-2.5">
            <TagRow />
          </div>
          <div className="-mx-2 mt-3">
            <ComponentList current={current} onPick={() => setOpenOn(null)} />
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** The library frame around every page: sidebar (or top bar), colour switch and the shared search. */
export function Shell({ children }: { children: ReactNode }): ReactNode {
  const [tone, setTone] = useTone();
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<string | null>(null);
  const deferredQuery = useDeferredValue(query.trim());
  const filter = useMemo<Filter>(() => ({ query: deferredQuery, tag }), [deferredQuery, tag]);
  const groups = useMemo(
    () => ALL_GROUPS.map((g) => ({ ...g, items: g.items.filter((x) => matches(x, filter)) })).filter((g) => g.items.length > 0),
    [filter],
  );
  const shown = groups.reduce((n, g) => n + g.items.length, 0);
  const search = useMemo<SearchState>(() => ({ query, setQuery, tag, setTag, filter, groups, shown }), [query, tag, filter, groups, shown]);

  return (
    <Search value={search}>
      <ToneContext value={tone}>
        <VariantScope value={{ ...DEFAULT_VARIANTS, page: tone === "dark" ? "dark" : "current" }}>
          <Sidebar tone={tone} setTone={setTone} />
          <TopBar tone={tone} setTone={setTone} />
          <div className="flex-1 lg:pl-72">{children}</div>
        </VariantScope>
      </ToneContext>
    </Search>
  );
}
