"use client";

import { Check, ChevronDown, Menu, Star, Tag, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  createContext,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type RefObject,
  use,
  useDeferredValue,
  useEffect,
  useId,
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
import { GlassButton } from "./GlassButton";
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

const ALL_GROUPS: Group[] = GROUPS.map((g) => ({
  ...g,
  items: ITEMS.filter((x) => x.group === g.id),
}));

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
      if (
        e.key !== "/" ||
        e.metaKey ||
        e.ctrlKey ||
        t.closest("input, textarea, [contenteditable]")
      )
        return;
      if (!input.current?.offsetParent) return;
      e.preventDefault();
      input.current.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [input]);
}

/**
 * One glass lens behind a list that glides to the hovered row (transform only). It appears in place on
 * first entry, so it never sweeps in from the top, and fades out when the pointer leaves.
 * Rows carry data-row; the list needs `relative isolate` and the lens element first inside it.
 */
/**
 * Soft fades at the top and bottom of a scrolling list, shown only when there is more to scroll that
 * way. Sets data-fade-top / data-fade-bottom; the .mira-fades class turns them into a mask.
 */
function useScrollFades(
  ref: { current: HTMLElement | null },
  active = true,
): void {
  useEffect(() => {
    const box = ref.current;
    if (!active || !box) return;
    const update = (): void => {
      const top = box.scrollTop > 1;
      const bottom = box.scrollTop + box.clientHeight < box.scrollHeight - 1;
      box.toggleAttribute("data-fade-top", top);
      box.toggleAttribute("data-fade-bottom", bottom);
    };
    update();
    box.addEventListener("scroll", update, { passive: true });
    // The list grows and shrinks with search and tag filters, and the box with the window.
    const ro = new ResizeObserver(update);
    ro.observe(box);
    for (const child of Array.from(box.children)) ro.observe(child);
    return () => {
      box.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [ref, active]);
}

function useGlideLens(): {
  lens: RefObject<HTMLDivElement | null>;
  onPointerOver: (e: ReactPointerEvent<HTMLElement>) => void;
  onPointerLeave: () => void;
} {
  const lens = useRef<HTMLDivElement>(null);
  function onPointerOver(e: ReactPointerEvent<HTMLElement>): void {
    const row = (e.target as HTMLElement).closest<HTMLElement>("[data-row]");
    const el = lens.current;
    if (!el || e.pointerType === "touch") return;
    // Off a row (a group title, a gap): hide it rather than leave it on the last row.
    if (!row) {
      delete el.dataset.on;
      return;
    }
    const shown = el.dataset.on === "";
    if (!shown) el.style.transition = "none";
    el.style.width = `${row.offsetWidth}px`;
    el.style.height = `${row.offsetHeight}px`;
    el.style.transform = `translate3d(${row.offsetLeft}px, ${row.offsetTop}px, 0)`;
    if (!shown) {
      void el.offsetWidth;
      el.style.transition = "";
      el.dataset.on = "";
    }
  }
  function onPointerLeave(): void {
    if (lens.current) delete lens.current.dataset.on;
  }
  return { lens, onPointerOver, onPointerLeave };
}

function SearchBox({ slash }: { slash?: boolean }): ReactNode {
  const { query, setQuery, tag, setTag } = useSearch();
  const ref = useRef<HTMLInputElement>(null);
  useSlashFocus(ref);
  return (
    <div className="relative">
      <div className="flex items-center gap-1 rounded-inner bg-ink/4 py-1 pl-3 pr-1 ring-1 ring-ink/6 focus-within:ring-peacock/40">
        <input
          ref={slash ? ref : undefined}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            tag ? `Search in ${tagLabel(tag)}` : "Search names, tags, sources"
          }
          aria-label="Search components by name, plain words, tag, source or research"
          className="min-w-0 flex-1 bg-transparent py-1 text-small text-ink outline-none placeholder:text-ink-3"
        />
        {tag ? (
          <button
            type="button"
            onClick={() => setTag(null)}
            aria-label={`Clear the ${tagLabel(tag)} filter`}
            className="inline-flex max-w-28 shrink-0 items-center gap-1 rounded-chip bg-peacock/10 py-0.5 pl-2 pr-1 text-micro mira-accent hover:bg-peacock/15"
          >
            <span className="truncate">{tagLabel(tag)}</span>
            <X aria-hidden className="size-3 shrink-0" />
          </button>
        ) : null}
        <TagMenu />
      </div>
    </div>
  );
}

/** "research" reads better with its count. */
function tagLabel(t: string): string {
  return t === "research" ? "Research" : t;
}

/**
 * The tag filter: a tag button at the end of the search bar opens a glass dropdown of tags, with the
 * same gliding lens as the sidebar. One tag at a time; "All components" clears it.
 * Keys: arrows move, Enter picks, Escape closes and returns to the button.
 */
function TagMenu(): ReactNode {
  const { tag, setTag } = useSearch();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const { lens, onPointerOver, onPointerLeave } = useGlideLens();
  const menuId = useId();

  // Close on a press outside.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, [open]);

  // On open, put focus on the picked option so the keyboard starts there.
  useEffect(() => {
    if (!open) return;
    root.current
      ?.querySelector<HTMLElement>(
        '[role="menuitemradio"][aria-checked="true"]',
      )
      ?.focus({ preventScroll: true });
  }, [open]);

  function pick(t: string | null): void {
    setTag(t);
    setOpen(false);
    button.current?.focus();
  }

  function onKeyDown(e: ReactKeyboardEvent<HTMLDivElement>): void {
    if (e.key === "Escape") {
      e.stopPropagation();
      setOpen(false);
      button.current?.focus();
      return;
    }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const items = [
      ...(root.current?.querySelectorAll<HTMLElement>(
        '[role="menuitemradio"]',
      ) ?? []),
    ];
    const at = items.indexOf(document.activeElement as HTMLElement);
    items[
      (at + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length
    ]?.focus();
  }

  const options: (string | null)[] = [null, ...FILTERS];

  return (
    <div ref={root} onKeyDown={onKeyDown} className="shrink-0">
      <button
        ref={button}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={
          tag ? `Filter by tag (now ${tagLabel(tag)})` : "Filter by tag"
        }
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "grid size-7 place-items-center rounded-chip transition-colors duration-150",
          tag || open
            ? "bg-peacock/10 mira-accent"
            : "text-ink-3 hover:bg-ink/6 hover:text-ink",
        )}
      >
        <Tag aria-hidden className="size-3.5" />
      </button>
      <div
        id={menuId}
        role="menu"
        aria-label="Filter by tag"
        data-open={open ? "" : undefined}
        inert={!open}
        data-lenis-prevent
        onPointerOver={onPointerOver}
        onPointerLeave={onPointerLeave}
        className="mira-menu hari-no-scrollbar absolute inset-x-0 top-full isolate z-50 mt-1.5 max-h-80 overflow-y-auto p-1.5"
      >
        <div ref={lens} aria-hidden className="mira-row-lens" />
        {options.map((t) => {
          const on = t === tag;
          return (
            <button
              key={t ?? "all"}
              type="button"
              role="menuitemradio"
              aria-checked={on}
              data-row
              onClick={() => pick(t)}
              className={cn(
                "flex w-full items-center gap-2 rounded-chip px-2 py-1.5 text-left text-small outline-none focus-visible:bg-ink/6",
                on ? "text-ink" : "text-ink-2 hover:text-ink",
                t === "research" && !on && "mira-accent",
              )}
            >
              <span className="min-w-0 flex-1 truncate">
                {t === null
                  ? "All components"
                  : t === "research"
                    ? `Research · ${RESEARCHED}`
                    : t}
              </span>
              {on ? (
                <Check aria-hidden className="size-3.5 shrink-0 text-peacock" />
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const RESEARCHED = ITEMS.filter((x) => x.researched).length;
/** "research" first: it's the filter people most want. */
const FILTERS = ["research", ...TAGS];

/**
 * Retired: the tag chips under the search, replaced by the tag dropdown in the search bar (TagMenu).
 * Kept for now; its usages are commented out below.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function TagRow(): ReactNode {
  const { tag, setTag } = useSearch();
  return (
    <ul
      aria-label="Filter by tag"
      className="hari-no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 py-0.5"
    >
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
                on
                  ? "bg-ink text-pearl"
                  : t === "research"
                    ? "bg-peacock/10 text-peacock hover:bg-peacock/15"
                    : "bg-ink/4 text-ink-2 hover:text-ink",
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

function ToneSwitch({
  tone,
  setTone,
  id,
}: {
  tone: Tone;
  setTone: (t: Tone) => void;
  id: string;
}): ReactNode {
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
  return path?.startsWith("/components/")
    ? path.slice("/components/".length)
    : null;
}

/** The Mira logo and name, linking home. */
function Brand(): ReactNode {
  return (
    <Link
      href="/"
      className="mira-head inline-flex items-center gap-2 text-body font-semibold tracking-tight text-ink"
    >
      <Image
        src="/brand/mira-logo.png"
        width={26}
        height={26}
        quality={90}
        alt=""
        priority
      />
      Mira
    </Link>
  );
}

/** Every component, grouped, filtered by the shared search and tag. Used by the sidebar and the phone drawer. */
/* Which sidebar groups are folded. One store, so the sidebar and the phone drawer agree, kept in
   localStorage. The server (and first paint) sees everything open. */
const FOLD_KEY = "mira:folded";
let folded: ReadonlySet<string> = new Set();
const foldListeners = new Set<() => void>();
let foldLoaded = false;
const NONE: ReadonlySet<string> = new Set();
function foldSubscribe(fn: () => void): () => void {
  if (!foldLoaded) {
    foldLoaded = true;
    try {
      folded = new Set(
        JSON.parse(localStorage.getItem(FOLD_KEY) ?? "[]") as string[],
      );
    } catch {}
  }
  foldListeners.add(fn);
  return () => foldListeners.delete(fn);
}
function toggleFold(id: string): void {
  const next = new Set(folded);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  folded = next;
  try {
    localStorage.setItem(FOLD_KEY, JSON.stringify([...next]));
  } catch {}
  for (const fn of foldListeners) fn();
}
function useFolded(): ReadonlySet<string> {
  return useSyncExternalStore(
    foldSubscribe,
    () => folded,
    () => NONE,
  );
}

function ComponentList({
  current,
  onPick,
}: {
  current: string | null;
  onPick?: () => void;
}): ReactNode {
  const { groups, query, tag } = useSearch();
  const fold = useFolded();
  // While searching or filtering, every matching group shows open, so no result is hidden.
  const filtering = query.trim() !== "" || tag !== null;
  return (
    <>
      {groups.map((g) => {
        // The group holding the open page stays open.
        const open =
          filtering ||
          !fold.has(g.id) ||
          g.items.some((x) => x.slug === current);
        const bodyId = `mira-group-${g.id}${onPick ? "-d" : ""}`;
        return (
          <nav key={g.id} aria-label={g.title} className="pb-2">
            <button
              type="button"
              aria-expanded={open}
              aria-controls={bodyId}
              onClick={(e) => {
                toggleFold(g.id);
                // A mouse click (detail > 0) shouldn't leave the keyboard focus ring behind.
                if (e.detail > 0) e.currentTarget.blur();
              }}
              disabled={filtering}
              className="mira-group mira-fold-head flex w-full items-center justify-between gap-2 rounded-chip px-2 pb-1 pt-2 text-left text-micro font-medium"
            >
              {g.title}
              <ChevronDown
                aria-hidden
                className="mira-fold-chevron size-3.5 shrink-0"
              />
            </button>
            <div
              id={bodyId}
              className="mira-fold"
              data-open={open || undefined}
              inert={!open}
            >
              <div className="mira-fold-inner pb-2">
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
                      {x.researched ? (
                        <span
                          aria-label="Backed by research"
                          className="size-1.5 shrink-0 rounded-full bg-peacock/60"
                        />
                      ) : null}
                      {x.off ? (
                        <span
                          aria-label="Retired"
                          className="size-1.5 shrink-0 rounded-full bg-ink/20"
                        />
                      ) : null}
                    </Link>
                  );
                })}
              </div>
            </div>
          </nav>
        );
      })}
      {groups.length === 0 ? (
        <p className="px-2 text-small text-ink-3">
          Nothing matches. Try a plain word, like “glass” or “tabs”.
        </p>
      ) : null}
    </>
  );
}

function Sidebar({
  tone,
  setTone,
}: {
  tone: Tone;
  setTone: (t: Tone) => void;
}): ReactNode {
  const current = useCurrentSlug();
  const list = useRef<HTMLDivElement>(null);
  useScrollFades(list);

  // Keep the open component's row in view inside the sidebar without moving the page.
  useEffect(() => {
    const box = list.current;
    const row = current
      ? box?.querySelector<HTMLElement>(`[data-row="${current}"]`)
      : null;
    if (!box || !row) return;
    const top = row.offsetTop - box.offsetTop;
    if (top < box.scrollTop + 48 || top > box.scrollTop + box.clientHeight - 96)
      box.scrollTo({ top: top - box.clientHeight / 3 });
  }, [current]);

  const {
    lens,
    onPointerOver: onOver,
    onPointerLeave: onLeave,
  } = useGlideLens();

  return (
    <>
      {/* Soft logo-coloured light behind the sidebar, so its glass has something to frost. */}
      <div aria-hidden className="mira-sidebar-backdrop hidden lg:block" />
      <aside className="mira mira-sidebar fixed inset-y-0 left-0 z-40 hidden w-72 flex-col lg:flex">
        <div className="px-5 pb-3 pt-6">
          <Brand />
          <p className="mt-1 text-micro text-ink-3">
            {ITEMS.length} thoughtful components
          </p>
          <div className="mt-4">
            <SearchBox slash />
          </div>
          {/* <div className="mt-2.5">
          <TagRow />
        </div> */}
        </div>
        <div
          ref={list}
          data-lenis-prevent
          onPointerOver={onOver}
          onPointerLeave={onLeave}
          className="mira-fades hari-no-scrollbar relative isolate min-h-0 flex-1 overflow-y-auto px-3 pb-6"
        >
          <div ref={lens} aria-hidden className="mira-row-lens" />
          <ComponentList current={current} />
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-hairline px-5 py-3">
          <ToneSwitch tone={tone} setTone={setTone} id="mira-tone" />
          <GlassButton
            href={REPO_URL}
            tone="smoke"
            size="sm"
            icon={<Star aria-hidden className="mira-star size-3.5" />}
            external
          >
            GitHub
          </GlassButton>
        </div>
      </aside>
    </>
  );
}

/** Phones and tablets: a sticky bar with the logo, colour switch and a Components button that opens the list. */
function TopBar({
  tone,
  setTone,
}: {
  tone: Tone;
  setTone: (t: Tone) => void;
}): ReactNode {
  const path = usePathname();
  const current = useCurrentSlug();
  // Open on one page only: following a link closes it without an effect.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn !== null && openOn === path;
  const drawer = useRef<HTMLDivElement>(null);
  useScrollFades(drawer, open);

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
        <div
          id="mira-drawer"
          ref={drawer}
          data-lenis-prevent
          className="mira-fades hari-no-scrollbar max-h-[75dvh] overflow-y-auto border-t border-hairline px-4 pb-4 pt-3"
        >
          <SearchBox />
          {/* <div className="mt-2.5">
            <TagRow />
          </div> */}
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
  const filter = useMemo<Filter>(
    () => ({ query: deferredQuery, tag }),
    [deferredQuery, tag],
  );
  const groups = useMemo(
    () =>
      ALL_GROUPS.map((g) => ({
        ...g,
        items: g.items.filter((x) => matches(x, filter)),
      })).filter((g) => g.items.length > 0),
    [filter],
  );
  const shown = groups.reduce((n, g) => n + g.items.length, 0);
  const search = useMemo<SearchState>(
    () => ({ query, setQuery, tag, setTag, filter, groups, shown }),
    [query, tag, filter, groups, shown],
  );

  return (
    <Search value={search}>
      <ToneContext value={tone}>
        <VariantScope
          value={{
            ...DEFAULT_VARIANTS,
            page: tone === "dark" ? "dark" : "current",
          }}
        >
          <Sidebar tone={tone} setTone={setTone} />
          <TopBar tone={tone} setTone={setTone} />
          <div className="flex-1 lg:pl-72">{children}</div>
        </VariantScope>
      </ToneContext>
    </Search>
  );
}
