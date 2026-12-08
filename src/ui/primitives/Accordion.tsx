"use client";

import { type ReactNode, useId, useState } from "react";
import { cn } from "../cn";
import { ChevronDown } from "../icons";

export interface AccordionItem {
  id: string;
  title: ReactNode;
  body: ReactNode;
}

interface AccordionProps {
  items: readonly AccordionItem[];
  className?: string;
}

/**
 * A list of questions where one answer is open at a time. Opening one smoothly
 * closes the other; clicking the open one closes it.
 */
export function Accordion({ items, className }: AccordionProps): ReactNode {
  const [open, setOpen] = useState<string | null>(null);
  const base = useId();
  return (
    <ul className={className}>
      {items.map((item) => {
        const isOpen = open === item.id;
        const panelId = `${base}-${item.id}`;
        return (
          <li key={item.id} className="border-b border-hairline first:border-t">
            <h3>
              <button
                id={`${panelId}-q`}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : item.id)}
                className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left text-body font-medium text-ink"
              >
                {item.title}
                <ChevronDown
                  size={18}
                  aria-hidden
                  className={cn("hari-accordion-chevron shrink-0 text-ink-3", isOpen && "rotate-180")}
                />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={`${panelId}-q`} data-open={isOpen || undefined} className="hari-accordion-panel" inert={!isOpen}>
              <div className="min-h-0 overflow-hidden">{item.body}</div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
