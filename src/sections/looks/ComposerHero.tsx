"use client";

import { type FormEvent, type ReactNode, useRef, useState } from "react";
import { CHAPTERS, type Chapter } from "@/data/landing";
import { ArrowRight, cn, PauseButton, Stage } from "@/ui";
import { useInViewLoop, useStepper, useTypewriter } from "@/ui/motion";
import { useScrollToId } from "../scroll";

const TYPE_SPEED = 32;

/** Nearest chapter for a typed prompt, by keyword hits. */
function matchChapter(text: string): Chapter | null {
  const t = text.toLowerCase();
  let best: Chapter | null = null;
  let score = 0;
  for (const c of CHAPTERS) {
    const s = c.keywords.reduce((n, k) => n + (t.includes(k) ? 1 : 0), 0);
    if (s > score) {
      best = c;
      score = s;
    }
  }
  return best;
}

/**
 * "Composer jump": Hari's composer as the hero. A prompt chip types itself and
 * takes you to that feature; anything typed goes to the closest chapter.
 * Without interaction the chips cycle on their own.
 */
export function ComposerHero({ className }: { className?: string }): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const loop = useInViewLoop(ref, 0.3);
  const [touched, setTouched] = useState(false);
  const [index, setIndex] = useStepper(CHAPTERS.length, 3400, loop.playing && !touched);
  const [draft, setDraft] = useState<string | null>(null);
  const [miss, setMiss] = useState(false);
  const scrollToId = useScrollToId();
  const chapter = CHAPTERS[index];
  const typed = useTypewriter(chapter.prompt, loop.playing || touched, TYPE_SPEED);
  const shown = draft ?? (loop.reduced ? chapter.prompt : typed);

  const go = (c: Chapter): void => {
    setTouched(true);
    setDraft(null);
    setMiss(false);
    setIndex(CHAPTERS.indexOf(c));
    window.setTimeout(() => scrollToId(c.id), c.prompt.length * TYPE_SPEED + 280);
  };

  const submit = (e: FormEvent): void => {
    e.preventDefault();
    const c = matchChapter(draft ?? "");
    if (!c) {
      setMiss(true);
      return;
    }
    setMiss(false);
    setTouched(true);
    scrollToId(c.id);
  };

  return (
    <div ref={ref} className={cn("relative mx-auto max-w-[760px]", className)}>
      <Stage wall="peacock" inset={false} className="rounded-stage">
        <form onSubmit={submit} className="p-3 sm:p-4" data-playing={loop.playing}>
          <label htmlFor="hero-composer" className="sr-only">
            Ask Hari for something, and the page jumps to that feature
          </label>
          <div className="hari-glass flex items-center gap-2 rounded-tile py-2 pl-4 pr-2 font-ui">
            <span aria-hidden className="text-ui text-peacock-glow">›</span>
            <input
              id="hero-composer"
              value={shown}
              onChange={(e) => {
                setTouched(true);
                setMiss(false);
                setDraft(e.target.value);
              }}
              onFocus={() => {
                setTouched(true);
                if (draft === null) setDraft("");
              }}
              placeholder="Try “sketch the flow” or “send to my phone”"
              autoComplete="off"
              className="h-10 min-w-0 flex-1 bg-transparent text-body text-stage-ink outline-none placeholder:text-stage-ink-3"
            />
            {draft === null && !loop.reduced ? <span aria-hidden className="hari-caret -ml-2 h-5 w-px bg-stage-ink" /> : null}
            <button
              type="submit"
              aria-label="Go to that feature"
              className="hari-press inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-stage-ink text-stage"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </form>
      </Stage>
      <p aria-live="polite" className="mt-3 min-h-5 text-center text-small text-ink-3">
        {miss ? "Nothing matched. Try whiteboard, phone, tasks or agents." : null}
      </p>
      <ul className="mt-1 flex flex-wrap justify-center gap-2" aria-label="Prompt ideas">
        {CHAPTERS.map((c, i) => (
          <li key={c.id}>
            <button
              type="button"
              onClick={() => go(c)}
              aria-current={i === index && draft === null ? "true" : undefined}
              className={cn(
                "hari-press h-9 rounded-full px-3.5 font-code text-ui ring-1 transition-colors duration-200",
                i === index && draft === null ? "bg-ink text-pearl ring-ink" : "bg-white/70 text-ink-2 ring-hairline hover:text-ink",
              )}
            >
              {c.prompt}
            </button>
          </li>
        ))}
      </ul>
      {loop.reduced || touched ? null : (
        <PauseButton paused={loop.paused} onToggle={loop.togglePaused} label="the prompt ideas" tone="light" className="absolute -right-12 top-4 hidden md:inline-flex" />
      )}
    </div>
  );
}
