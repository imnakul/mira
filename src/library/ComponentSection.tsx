"use client";

import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { highlight } from "sugar-high";
import type { HariReleaseInfo } from "@/lib/releases";
import type { GalleryEntry } from "@/sections/gallery/entries";
import { DEFAULT_VARIANTS, VariantScope } from "@/sections/variants/useVariant";
import { cn, GlidingTabs } from "@/ui";
import { FIRST_IMPORT, NAMES } from "./names";
import { buildPrompt } from "./prompt";
import { type Sources, useSources } from "./sources";

export type View = "visual" | "code" | "prompt";

const VIEWS: { id: View; label: string }[] = [
  { id: "visual", label: "Visual" },
  { id: "code", label: "Code" },
  { id: "prompt", label: "Prompt for agents" },
];

const VIEW_KEY = "murli-ui:view";

/**
 * Mounts the live component while it is near the screen and unmounts it when it is far away,
 * keeping its last height, so a page of 100+ running components stays light.
 */
function Near({ children }: { children: ReactNode }): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<{ near: boolean; height: number | null }>({ near: false, height: null });
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setState((s) => (s.near ? s : { near: true, height: s.height }));
        else setState((s) => (s.near ? { near: false, height: node.offsetHeight } : s));
      },
      { rootMargin: "1600px 0px" },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={!state.near && state.height ? { height: state.height } : undefined}>
      {state.near ? children : state.height ? null : <div className="h-96" />}
    </div>
  );
}

function CopyButton({ text, label = "Copy" }: { text: string; label?: string }): ReactNode {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!done) return;
    const t = window.setTimeout(() => setDone(false), 1600);
    return () => window.clearTimeout(t);
  }, [done]);
  return (
    <button
      type="button"
      onClick={() => {
        void navigator.clipboard.writeText(text).then(() => setDone(true));
      }}
      className="hari-press rounded-chip bg-ink px-3 py-1.5 text-small font-medium text-pearl transition-opacity duration-200 hover:opacity-90"
    >
      {done ? "Copied" : label}
    </button>
  );
}

function CodeBlock({ code }: { code: string }): ReactNode {
  const html = useMemo(() => highlight(code), [code]);
  return (
    <pre data-lenis-prevent className="murli-code max-h-[38rem] overflow-auto px-5 py-4 text-ink">
      <code dangerouslySetInnerHTML={{ __html: html }} />
    </pre>
  );
}

function Loading(): ReactNode {
  return <div className="px-5 py-16 text-center text-small text-ink-3">Loading the source…</div>;
}

function CodeView({ id, sources }: { id: string; sources: Sources | null }): ReactNode {
  const [file, setFile] = useState<string>("usage");
  if (!sources) return <Loading />;
  const src = sources.entries[id];
  const options = ["usage", ...src.files];
  const code = file === "usage" ? src.usage : (sources.files[file] ?? "");
  return (
    <div>
      <div className="flex items-center gap-3 border-b border-hairline px-3 py-2">
        <div data-lenis-prevent className="hari-no-scrollbar flex min-w-0 flex-1 gap-1 overflow-x-auto">
          {options.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFile(f)}
              title={f === "usage" ? "How it is used" : f}
              className={cn(
                "whitespace-nowrap rounded-chip px-2.5 py-1 font-code text-micro transition-colors duration-200",
                f === file ? "bg-ink/6 text-ink" : "text-ink-3 hover:text-ink",
              )}
            >
              {f === "usage" ? "Usage" : f.split("/").pop()}
            </button>
          ))}
        </div>
        <CopyButton text={code} />
      </div>
      {file !== "usage" ? <p className="px-5 pt-3 font-code text-micro text-ink-3">{file}</p> : null}
      <CodeBlock code={code} />
    </div>
  );
}

function PromptView({ entry, group, sources }: { entry: GalleryEntry; group: string; sources: Sources | null }): ReactNode {
  if (!sources) return <Loading />;
  const names = NAMES[entry.id];
  const text = buildPrompt({ entry, name: names.name, aka: names.aka, group, source: sources.entries[entry.id] });
  return (
    <div>
      <div className="flex items-center justify-between gap-3 border-b border-hairline px-5 py-2.5">
        <p className="text-small text-ink-2">Paste this into Claude Code, Codex or Cursor in the project that needs it.</p>
        <CopyButton text={text} label="Copy prompt" />
      </div>
      <pre data-lenis-prevent className="max-h-[38rem] overflow-auto whitespace-pre-wrap px-5 py-4 font-code text-small leading-relaxed text-ink-2">
        {text}
      </pre>
    </div>
  );
}

function SourcePanel({ view, entry, group }: { view: "code" | "prompt"; entry: GalleryEntry; group: string }): ReactNode {
  const sources = useSources();
  return view === "code" ? <CodeView id={entry.id} sources={sources} /> : <PromptView entry={entry} group={group} sources={sources} />;
}

function Visual({ entry, release }: { entry: GalleryEntry; release: HariReleaseInfo }): ReactNode {
  return (
    <Near>
      <VariantScope value={entry.params ?? {}}>
        <div
          data-page={entry.dark ? "dark" : undefined}
          data-pcards={entry.params?.pcards ?? DEFAULT_VARIANTS.pcards}
          data-ptabs={entry.params?.ptabs ?? DEFAULT_VARIANTS.ptabs}
          data-ptext={entry.params?.ptext ?? DEFAULT_VARIANTS.ptext}
          data-pband={entry.params?.pband}
          data-pvis={entry.params?.pvis ?? DEFAULT_VARIANTS.pvis}
          data-vtrack={entry.params?.vtrack ?? DEFAULT_VARIANTS.vtrack}
          data-vscrim={entry.params?.vscrim ?? DEFAULT_VARIANTS.vscrim}
          // Pieces built to tuck under a hero (negative top margin) sit flat in their card here.
          className={cn("overflow-x-clip py-10 [&>section]:mt-0!", entry.dark && "hari-tone bg-pearl")}
        >
          {entry.render(release)}
        </div>
      </VariantScope>
    </Near>
  );
}

export function readView(): View {
  try {
    const v = localStorage.getItem(VIEW_KEY);
    if (v === "code" || v === "prompt") return v;
  } catch {}
  return "visual";
}

/** One component: its names, status, and the Visual | Code | Prompt switch. */
export function ComponentSection({
  entry,
  group,
  index,
  release,
  initialView,
}: {
  entry: GalleryEntry;
  group: string;
  index: number;
  release: HariReleaseInfo;
  initialView: View;
}): ReactNode {
  const [picked, setView] = useState<View | null>(null);
  const view = picked ?? initialView;
  const names = NAMES[entry.id];

  return (
    <article id={entry.id} data-entry={entry.id} aria-labelledby={`${entry.id}-name`} className="scroll-mt-6 pt-14">
      <header className="murli flex flex-wrap items-end justify-between gap-x-8 gap-y-4 px-1">
        <div className="min-w-0 max-w-[46rem]">
          <p className="flex items-center gap-2 text-micro text-ink-3">
            <span className="font-code tabular-nums">{String(index).padStart(3, "0")}</span>
            <span aria-hidden>·</span>
            <span>{group}</span>
            <span aria-hidden>·</span>
            <span title={`Added ${names.added ?? FIRST_IMPORT.added}`}>From {names.from ?? FIRST_IMPORT.from}</span>
            <span
              className={cn(
                "ml-1 rounded-chip px-2 py-0.5 text-micro",
                entry.off ? "bg-ink/5 text-ink-3" : "bg-peacock/10 text-peacock",
              )}
            >
              {entry.off ? "Retired" : "In use"}
            </span>
          </p>
          <h2 id={`${entry.id}-name`} className="mt-2 text-heading font-semibold tracking-tight text-ink">
            {names.name}
          </h2>
          <p className="mt-1 text-body text-ink-2">
            <span className="text-ink-3">Also called </span>“{names.aka}”
          </p>
          <p className="mt-2 text-small text-ink-3">{entry.plain}</p>
        </div>
        <GlidingTabs
          options={VIEWS}
          value={view}
          onChange={(v) => {
            setView(v);
            try {
              localStorage.setItem(VIEW_KEY, v);
            } catch {}
          }}
          layoutId={`view-${entry.id}`}
          ariaLabel={`${names.name}: view`}
          size="sm"
        />
      </header>
      <div className="mt-5 overflow-hidden rounded-stage bg-paper/60 shadow-tile ring-1 ring-hairline">
        {view === "visual" ? <Visual entry={entry} release={release} /> : <div className="murli"><SourcePanel view={view} entry={entry} group={group} /></div>}
      </div>
    </article>
  );
}
