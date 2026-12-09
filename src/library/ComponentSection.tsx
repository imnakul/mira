"use client";

import { Code, Eye, Sparkles } from "lucide-react";
import { memo, type ReactNode, useEffect, useMemo, useState } from "react";
import { highlight } from "sugar-high";
import type { HariReleaseInfo } from "@/lib/releases";
import type { GalleryEntry } from "@/sections/gallery/entries";
import { DEFAULT_VARIANTS, VariantScope } from "@/sections/variants/useVariant";
import { Check, cn, Copy, GlidingTabs } from "@/ui";
import { NAMES } from "./names";
import { RESEARCH } from "./research";
import { buildPrompt } from "./prompt";
import { type Sources, useSources } from "./sources";

export type View = "visual" | "code" | "prompt";

const VIEWS: { id: View; label: string; icon: ReactNode }[] = [
  { id: "visual", label: "Visual", icon: <Eye aria-hidden className="size-3.5" /> },
  { id: "code", label: "Code", icon: <Code aria-hidden className="size-3.5" /> },
  { id: "prompt", label: "Prompt", icon: <Sparkles aria-hidden className="size-3.5 -translate-y-[0.75px]" /> },
];


const VIEW_KEY = "mira:view";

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
      data-done={done || undefined}
      onClick={() => {
        void navigator.clipboard.writeText(text).then(() => setDone(true));
      }}
      className="mira-copy mira-ctl hari-press shrink-0 text-ink-2 hover:bg-ink/5 hover:text-ink"
    >
      <span aria-hidden className="relative grid size-3.5 place-items-center">
        <Copy className="mira-copy-icon size-3.5" strokeWidth={2} />
        <Check className="mira-copy-icon mira-copy-done size-3.5 text-peacock" strokeWidth={2.4} />
      </span>
      <span aria-live="polite">{done ? "Copied" : label}</span>
    </button>
  );
}

function CodeBlock({ code }: { code: string }): ReactNode {
  const html = useMemo(() => highlight(code), [code]);
  return (
    <pre data-lenis-prevent className="mira-code max-h-[38rem] overflow-auto px-5 py-4 text-ink">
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
      <div className="flex items-center gap-3 border-b border-hairline p-2">
        <div data-lenis-prevent className="hari-no-scrollbar flex min-w-0 flex-1 gap-1 overflow-x-auto pr-6 [mask-image:linear-gradient(to_right,black_calc(100%-2rem),transparent)]">
          {options.map((f) => (
            <button
              key={f}
              type="button"
              onClick={(e) => {
                setFile(f);
                // A mouse click shouldn't leave the keyboard focus ring behind.
                if (e.detail > 0) e.currentTarget.blur();
              }}
              title={f === "usage" ? "How it is used" : f}
              className={cn(
                "mira-ctl whitespace-nowrap",
                f === file ? "bg-ink/6 text-ink" : "text-ink-3 hover:bg-ink/4 hover:text-ink",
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
      <div className="flex items-center justify-between gap-3 border-b border-hairline py-2 pl-5 pr-2">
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
  );
}

export function readView(): View {
  try {
    const v = localStorage.getItem(VIEW_KEY);
    if (v === "code" || v === "prompt") return v;
  } catch {}
  return "visual";
}

/** The facts behind a component, each linked to its source. */
function WhyItWorks({ id }: { id: string }): ReactNode {
  const found = RESEARCH[id];
  if (!found?.length) return null;
  return (
    <section aria-label="Why it works" className="mira mira-card mt-4 px-5 py-4">
      <h3 className="mira-head text-small font-semibold text-ink">Why it works</h3>
      <ul className="mt-2 space-y-3">
        {found.map((f) => (
          <li key={f.url} className="text-small text-ink-2">
            <p>{f.text}</p>
            <a href={f.url} target="_blank" rel="noreferrer" className="mt-1 inline-block text-micro text-peacock underline decoration-peacock/30 underline-offset-2 hover:decoration-peacock">
              {f.title}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** One component on its own page: its names, tags and the Visual | Code | Prompt switch. */
export const ComponentSection = memo(function ComponentSection({
  entry,
  group,
  release,
  initialView,
  onTag,
}: {
  entry: GalleryEntry;
  group: string;
  release: HariReleaseInfo;
  initialView: View;
  onTag: (tag: string) => void;
}): ReactNode {
  const [picked, setView] = useState<View | null>(null);
  const view = picked ?? initialView;
  const names = NAMES[entry.id];

  return (
    <article aria-labelledby={`${entry.id}-name`}>
      {/* Reading order: what it is (name, other name, one plain line), then the quiet facts, then
          tags and the view switch on one bar right above the demo. One idea per line, no dot-strings. */}
      <header className="mira px-1">
        <h1 id={`${entry.id}-name`} className="mira-head text-section font-semibold text-ink">
          {names.name}
        </h1>
        <p className="mira-head mt-2 text-body text-ink-2">
          <span className="text-ink-3">Also called </span>“{names.aka}”
        </p>
        <p className="mt-4 text-body leading-relaxed text-ink-2">{entry.plain}</p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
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
            className="mira-mono"
          />
          <ul aria-label="Tags" className="flex flex-wrap justify-end gap-1.5">
            {RESEARCH[entry.id] ? (
              <li>
                <button type="button" onClick={() => onTag("research")} className="mira-accent mira-ctl bg-peacock/10">
                  Backed by research
                </button>
              </li>
            ) : null}
            {names.tags.map((t) => (
              <li key={t}>
                <button type="button" onClick={() => onTag(t)} className="mira-ctl bg-ink/4 text-ink-2 hover:text-ink">
                  {t}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </header>
      {/* The demo sits raw on the page, no card around it; code and prompt keep a frame to hold the text. */}
      {view === "visual" ? (
        // Full bleed: cancels the page side padding so the demo runs from the sidebar to the scrollbar.
        <div className="-mx-4 mt-4 sm:-mx-8">
          <Visual entry={entry} release={release} />
        </div>
      ) : (
        <div className="mira mira-card mt-4 overflow-hidden">
          <SourcePanel view={view} entry={entry} group={group} />
        </div>
      )}
      <WhyItWorks id={entry.id} />
    </article>
  );
});
