"use client";

import { ArrowUp, AtSign, Paperclip } from "lucide-react";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import type { ProviderGlyphId } from "@/data/providers";
import { cn } from "../../cn";
import { ProviderMark } from "../../primitives/ProviderMark";

/** Small pieces the harness views share: messages, pills and the composer. */

/** How a marked part plays in the `moment` motion (tokens.css): once, after its delay. */
export type HxIn = "rise" | "pop" | "fill" | "draw" | "cursor" | "press" | "peek";

export interface HxMarks {
  "data-hx-in"?: HxIn;
  "data-hx-key"?: string;
  style?: CSSProperties;
}

/** Marks a part to play once in the `moment` motion, `ms` after the tile comes into view. */
export function hxIn(kind: HxIn, ms = 0, style?: CSSProperties): HxMarks {
  return { "data-hx-in": kind, style: { ...style, "--hx-d": `${ms}ms` } as CSSProperties };
}

/** Marks the feature itself: ringed by the highlight. `main` is where narrow tiles zoom. */
export function hxKey(main = false): HxMarks {
  return { "data-hx-key": main ? "main" : "" };
}

export function UserBubble({ children, className, marks }: { children: ReactNode; className?: string; marks?: HxMarks }): ReactNode {
  return (
    <div {...marks} className={cn("ml-auto w-fit max-w-[78%] rounded-[14px] rounded-br-[5px] bg-hx-raise-2 px-3.5 py-2 text-[13.5px] leading-[1.5] ring-1 ring-hx-stroke", className)}>
      {children}
    </div>
  );
}

interface AgentMessageProps {
  provider: ProviderGlyphId;
  name: string;
  model?: string;
  children: ReactNode;
  className?: string;
  marks?: HxMarks;
}

export function AgentMessage({ provider, name, model, children, className, marks }: AgentMessageProps): ReactNode {
  return (
    <div {...marks} className={cn("flex gap-3", className)}>
      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-[7px] bg-hx-raise text-hx-ink ring-1 ring-hx-stroke">
        <ProviderMark id={provider} name={name} size={14} />
      </span>
      <div className="min-w-0 flex-1 text-[13.5px] leading-[1.6] text-hx-ink">
        <div className="mb-0.5 flex items-center gap-2 text-[12px]">
          <span className="font-medium">{name}</span>
          {model ? <span className="text-hx-ink-3">{model}</span> : null}
        </div>
        {children}
      </div>
    </div>
  );
}

export function Pill({ children, className, icon, marks }: { children: ReactNode; className?: string; icon?: ReactNode; marks?: HxMarks }): ReactNode {
  return (
    <span
      {...marks}
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-[7px] bg-hx-raise px-2 text-[11.5px] text-hx-ink-2 ring-1 ring-hx-stroke [&_svg]:size-3",
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}

export function Code({ children }: { children: ReactNode }): ReactNode {
  return <code className="rounded-[5px] bg-hx-select px-1 font-code text-[12px]">{children}</code>;
}

/** Hari's composer: the box, then model, effort and mode chips. */
export function HxComposer({
  placeholder = "Ask, build, / for commands, @ for references…",
  chips = ["Claude · Sonnet 5.5", "Medium", "Auto"],
  attached,
  className,
}: {
  placeholder?: string;
  chips?: readonly string[];
  attached?: ReactNode;
  className?: string;
}): ReactNode {
  return (
    <div className={cn("rounded-[14px] bg-hx-raise-2 p-3 ring-1 ring-hx-stroke shadow-soft", className)}>
      {attached ? <div className="mb-2 flex flex-wrap gap-1.5">{attached}</div> : null}
      <div className="text-[13.5px] text-hx-ink-3">{placeholder}</div>
      <div className="mt-3 flex items-center gap-1.5">
        <span className="grid size-6 place-items-center text-hx-ink-3 [&_svg]:size-3.5">
          <Paperclip />
        </span>
        <span className="grid size-6 place-items-center text-hx-ink-3 [&_svg]:size-3.5">
          <AtSign />
        </span>
        {chips.map((chip) => (
          <Pill key={chip}>{chip}</Pill>
        ))}
        <span className="ml-auto grid size-6.5 place-items-center rounded-md bg-hx-ink text-hx-base [&_svg]:size-3.5">
          <ArrowUp />
        </span>
      </div>
    </div>
  );
}

/** The app's buttons: `primary` is the accent fill (one per view), `glass` the thin-outline secondary
 *  (mono-clone SecondaryButton). Never a black fill: that is only the composer's send button. */
export function HxButton({ tone = "primary", className, children, ...rest }: { tone?: "primary" | "glass"; className?: string; children: ReactNode } & HTMLAttributes<HTMLSpanElement>): ReactNode {
  return (
    <span
      {...rest}
      className={cn(
        "inline-flex h-7 shrink-0 items-center justify-center gap-1.5 rounded-md px-3 text-[12px] font-medium [&_svg]:size-3.5",
        tone === "primary" ? "bg-hx-accent text-hx-on-accent" : "text-hx-ink-2 ring-1 ring-hx-stroke",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** A view's top bar: title on the left, anything on the right. */
export function ViewBar({ title, children, className }: { title: ReactNode; children?: ReactNode; className?: string }): ReactNode {
  return (
    <div className={cn("flex h-12 shrink-0 items-center gap-3 border-b border-hx-stroke px-5 text-[13.5px]", className)}>
      <span className="font-medium">{title}</span>
      <span className="ml-auto flex items-center gap-2">{children}</span>
    </div>
  );
}

/** A segmented switch (Day / Week / Month, Chat / Terminal). */
export function Segments({ options, active }: { options: readonly string[]; active: string }): ReactNode {
  return (
    <span className="inline-flex rounded-[8px] bg-hx-select p-0.5 text-[12px]">
      {options.map((o) => (
        <span key={o} className={cn("rounded-[6px] px-2.5 py-0.5", o === active ? "bg-hx-raise-2 font-medium text-hx-ink shadow-soft" : "text-hx-ink-2")}>
          {o}
        </span>
      ))}
    </span>
  );
}

/** A slightly wobbly rectangle, like a hand-drawn whiteboard shape. Deterministic. */
export function roughRect(x: number, y: number, w: number, h: number, k = 1): string {
  const j = (n: number): number => Math.sin(n * 12.9898 * k) * 1.6;
  return `M${x + j(1)} ${y + j(2)} C ${x + w * 0.3} ${y - 1.5 + j(3)}, ${x + w * 0.7} ${y + 1.2}, ${x + w + j(4)} ${y + j(5)}
    C ${x + w + 1.4} ${y + h * 0.35}, ${x + w - 1} ${y + h * 0.7}, ${x + w + j(6)} ${y + h + j(7)}
    C ${x + w * 0.7} ${y + h + 1.6}, ${x + w * 0.3} ${y + h - 1}, ${x + j(8)} ${y + h + j(9)}
    C ${x - 1.2} ${y + h * 0.65}, ${x + 1} ${y + h * 0.3}, ${x + j(10)} ${y + j(11) + 2}`;
}
