"use client";

import * as m from "motion/react-m";
import { type KeyboardEvent, type ReactNode } from "react";
import { cn } from "../cn";
import { SPRING } from "../motion";
import { Halftone } from "./Halftone";

export interface ExpandingCard {
  id: string;
  label: string;
  icon: ReactNode;
  /** A Hari folder colour (CSS colour value from tokens, e.g. var(--color-tint-teal)). */
  tint: string;
  content: ReactNode;
}

interface ExpandingCardsProps {
  cards: readonly ExpandingCard[];
  value: string;
  onChange: (id: string) => void;
  className?: string;
  /** Desktop height of the row. */
  heightClassName?: string;
}

/**
 * Narrow tinted strips with a sideways label; one strip is open and shows its demo.
 * Click or Enter opens a strip (aria-expanded). Width changes are FLIP layout
 * animations (transform), not width transitions. On mobile the strips stack.
 */
export function ExpandingCards({ cards, value, onChange, className, heightClassName = "md:h-[560px]" }: ExpandingCardsProps): ReactNode {
  const onKey = (event: KeyboardEvent<HTMLButtonElement>, index: number): void => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
    const next = cards[(index + delta + cards.length) % cards.length];
    onChange(next.id);
    document.getElementById(`xc-trigger-${next.id}`)?.focus();
  };

  return (
    <div className={cn("flex flex-col gap-2 md:flex-row", heightClassName, className)}>
      {cards.map((card, index) => {
        const open = card.id === value;
        return (
          <m.div
            key={card.id}
            layout
            transition={SPRING.soft}
            className={cn(
              "relative isolate overflow-hidden rounded-tile ring-1 ring-ink/6",
              open ? "md:flex-[7_1_0%]" : "md:flex-[1_1_0%]",
            )}
            style={{ backgroundColor: `color-mix(in oklab, ${card.tint} 16%, var(--color-pearl-2))` }}
          >
            <Halftone className={cn("transition-opacity duration-300", open ? "opacity-0" : "opacity-100")} />
            <button
              id={`xc-trigger-${card.id}`}
              type="button"
              aria-expanded={open}
              aria-controls={`xc-panel-${card.id}`}
              onClick={() => onChange(card.id)}
              onKeyDown={(event) => onKey(event, index)}
              className={cn(
                "relative z-10 flex w-full items-center gap-3 p-4 text-left md:h-full md:flex-col md:items-center md:justify-between md:py-6",
                open && "md:pointer-events-none md:absolute md:inset-x-0 md:top-0 md:h-auto md:flex-row md:justify-start",
              )}
            >
              <m.span
                layout="position"
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-inner bg-pearl-2 text-ink shadow-tile [&>svg]:size-4"
                style={{ color: `color-mix(in oklab, ${card.tint} 70%, var(--color-ink))` }}
              >
                {card.icon}
              </m.span>
              <m.span
                layout="position"
                className={cn(
                  "text-small font-semibold text-ink",
                  !open && "md:[writing-mode:vertical-rl] md:rotate-180",
                )}
              >
                {card.label}
              </m.span>
            </button>
            {open ? (
              <m.div
                id={`xc-panel-${card.id}`}
                role="region"
                aria-label={card.label}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.18 }}
                className="relative px-2 pb-2 md:absolute md:inset-x-2 md:bottom-2 md:top-16 md:px-0 md:pb-0"
              >
                {card.content}
              </m.div>
            ) : null}
          </m.div>
        );
      })}
    </div>
  );
}
