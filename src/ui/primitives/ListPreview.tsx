"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { type ReactNode, useRef } from "react";
import { cn } from "../cn";
import { BLUR_SWAP, useInViewLoop, useStepper } from "../motion";
import { PauseButton } from "./PauseButton";

export interface ListPreviewItem {
  id: string;
  title: string;
  line: string;
  icon?: ReactNode;
}

interface ListPreviewProps {
  items: readonly ListPreviewItem[];
  renderPreview: (id: string, playing: boolean) => ReactNode;
  /** Milliseconds each row stays selected while auto-advancing. */
  interval?: number;
  label: string;
  /** A taller preview (600px), for a phone. */
  tall?: boolean;
}

/**
 * A list on the left, a live preview on the right. A thin line under the selected
 * row shows time until the next one; clicking a row stops the auto-advance.
 * On mobile the preview sits under the selected row.
 */
export function ListPreview({ items, renderPreview, interval = 5200, label, tall = false }: ListPreviewProps): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const loop = useInViewLoop(ref);
  const [index, setIndex] = useStepper(items.length, interval, loop.playing);
  const active = items[index];

  const select = (i: number): void => {
    setIndex(i);
    loop.setPaused(true);
  };

  const preview = (
    <AnimatePresence mode="wait" initial={false}>
      <m.div key={active.id} {...BLUR_SWAP} className="h-full">
        {renderPreview(active.id, loop.inView && !loop.reduced)}
      </m.div>
    </AnimatePresence>
  );

  return (
    <div ref={ref} className="grid gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10">
      <ul aria-label={label} className="flex flex-col">
        {items.map((item, i) => {
          const selected = i === index;
          return (
            <li key={item.id} className="border-b border-hairline last:border-b-0">
              <button
                type="button"
                aria-current={selected ? "true" : undefined}
                onClick={() => select(i)}
                className="group relative flex w-full items-start gap-3 py-3.5 text-left"
              >
                {item.icon ? (
                  <span
                    className={cn(
                      "mt-0.5 inline-flex shrink-0 transition-colors duration-200 [&>svg]:size-4",
                      selected ? "text-peacock" : "text-ink-3 group-hover:text-ink-2",
                    )}
                  >
                    {item.icon}
                  </span>
                ) : null}
                <span className="min-w-0">
                  <span className={cn("block text-body font-medium transition-colors duration-200", selected ? "text-ink" : "text-ink-2 group-hover:text-ink")}>
                    {item.title}
                  </span>
                  <span
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                      selected ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <span className="overflow-hidden text-small text-ink-2">{item.line}</span>
                  </span>
                </span>
                {selected ? (
                  <span aria-hidden className="absolute inset-x-0 -bottom-px h-px overflow-hidden">
                    <span
                      key={`${item.id}-${loop.playing}`}
                      className="block h-full w-full origin-left bg-peacock"
                      style={{
                        transform: loop.playing ? undefined : "scaleX(1)",
                        animation: loop.playing ? `hari-progress ${interval}ms linear both` : undefined,
                      }}
                    />
                  </span>
                ) : null}
              </button>
              {selected ? <div className="pb-4 md:hidden">{preview}</div> : null}
            </li>
          );
        })}
      </ul>
      <div className="relative hidden md:block">
        <div className={cn("sticky top-28", tall ? "h-[600px]" : "h-[440px]")}>{preview}</div>
        <PauseButton
          paused={loop.paused}
          onToggle={loop.togglePaused}
          label="the small things list"
          tone="light"
          className="absolute -top-10 right-0"
        />
      </div>
    </div>
  );
}
