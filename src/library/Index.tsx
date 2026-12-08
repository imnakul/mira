"use client";

import { useLenis } from "lenis/react";
import Link from "next/link";
import { type ReactNode, useEffect, useRef } from "react";
import { cn } from "@/ui";
import { GROUPS, href, type Item, ITEMS } from "./catalog";
import { TAGS } from "./names";
import { RETIRED, useSearch } from "./Shell";

const RESEARCHED = ITEMS.filter((x) => x.researched).length;
/** "research" first: it's the filter people most want. */
const FILTERS = ["research", ...TAGS];

/** The tag chips: one picked at a time, picking it again clears it. */
function TagRow(): ReactNode {
  const { tag, setTag } = useSearch();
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

/** One component in the index: its number, names and tags, linked to its own page. */
function Card({ x }: { x: Item }): ReactNode {
  return (
    <li>
      <Link
        href={href(x)}
        className="group flex h-full flex-col rounded-tile bg-paper/60 px-5 py-4 shadow-tile ring-1 ring-hairline transition-[box-shadow,transform] duration-200 hover:ring-ink/15 active:scale-99"
      >
        <span className="flex items-center gap-2 text-micro text-ink-3">
          <span className="font-code tabular-nums">{String(x.index).padStart(3, "0")}</span>
          {x.researched ? <span className="rounded-chip bg-peacock/10 px-1.5 text-peacock">Research</span> : null}
          {x.off ? <span className="rounded-chip bg-ink/5 px-1.5">Retired</span> : null}
        </span>
        <span className="mt-2 text-body font-semibold tracking-tight text-ink">{x.name}</span>
        <span className="mt-1 text-small text-ink-2">“{x.aka}”</span>
        <span className="mt-auto flex flex-wrap gap-1 pt-3">
          {x.tags.map((t) => (
            <span key={t} className="rounded-chip bg-ink/4 px-1.5 py-0.5 text-micro text-ink-3">
              {t}
            </span>
          ))}
        </span>
      </Link>
    </li>
  );
}

/** The home page: every component as a card, grouped, filtered by the shared search and tags. */
export function Index(): ReactNode {
  const { filter, groups, shown, setQuery, setTag } = useSearch();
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

  return (
    <main id="top" className="murli pb-40">
      <div className="mx-auto max-w-[88rem] px-4 sm:px-8">
        <header className="pb-6 pt-16 sm:pt-24">
          <h1 className="text-title font-semibold tracking-tight text-ink">Murli UI</h1>
          <p className="mt-4 max-w-[40rem] text-lead text-ink-2">
            Interface pieces with a premium feel, each one live on its own page. Switch any of them to its code, or to a prompt
            you can hand a coding agent.
          </p>
          <p className="mt-4 text-small text-ink-3">
            {ITEMS.length} components in {GROUPS.length} groups. {RETIRED} are marked retired and wait for review. Our own work is
            marked Source GKK.
          </p>
          <div className="mt-8">
            <TagRow />
          </div>
        </header>
        <div ref={results} aria-live="polite" className="min-h-6 text-small text-ink-3">
          {filtering ? (
            <p className="flex flex-wrap items-center gap-x-3">
              <span>
                {shown} of {ITEMS.length} match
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
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-6 pt-16">
            <h2 id={`${g.id}-title`} className="border-b border-hairline pb-3 text-small font-medium text-ink-3">
              {g.title} <span className="tabular-nums">· {g.items.length}</span>
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {g.items.map((x) => (
                <Card key={x.id} x={x} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
