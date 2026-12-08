"use client";

import { Check, Clipboard, FileText, Image as ImageIcon, Smartphone } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../cn";
import { useStepper } from "../motion";
import { WALL_CLASS, type Wallpaper } from "../primitives/Stage";
import { AgentPane, Composer, useReveal, type AgentScript } from "./Agent";

/** Focus mode: up to four running chats side by side, the focused one outlined. */
export function FocusGrid({ scripts, playing, className }: { scripts: readonly AgentScript[]; playing: boolean; className?: string }): ReactNode {
  const [focus] = useStepper(scripts.length, 2600, playing);
  return (
    <div className={cn("grid size-full grid-cols-2 grid-rows-2 gap-2 p-2", className)}>
      {scripts.slice(0, 4).map((script, i) => (
        <AgentPane key={script.title} script={script} playing={playing} speed={680 + i * 170} focused={i === focus} />
      ))}
    </div>
  );
}

/** A single chat filling the view, with the composer at the bottom. */
export function ChatView({ script, playing, composer }: { script: AgentScript; playing: boolean; composer?: ReactNode }): ReactNode {
  return (
    <div className="flex size-full flex-col gap-2 p-3">
      <AgentPane script={script} playing={playing} className="flex-1" />
      {composer ?? <Composer busy={playing} />}
    </div>
  );
}

const TRANSFERS = [
  { icon: <ImageIcon />, name: "whiteboard-photo.jpg", meta: "From Pixel 9 · 2.4 MB" },
  { icon: <Clipboard />, name: "Clipboard: https://hari…/download", meta: "From Pixel 9 · text" },
  { icon: <FileText />, name: "Hari_0.16.0_android.apk", meta: "To Pixel 9 · 48 MB" },
] as const;

/** Share on the desktop: what moved between the PC and the phone. */
export function ShareDesktopView({ playing }: { playing: boolean }): ReactNode {
  const shown = useReveal(TRANSFERS.length, playing, 900, 3200);
  return (
    <div className="flex size-full flex-col gap-3 bg-[rgb(18_18_22/0.82)] p-5">
      <div className="flex items-center justify-between">
        <p className="text-ui font-medium">Share</p>
        <span className="inline-flex items-center gap-1.5 rounded-md bg-done/15 px-2.5 py-1 text-ui-xs text-done">
          <Smartphone className="size-3" /> Pixel 9 connected
        </span>
      </div>
      <ul className="flex flex-col gap-2">
        {TRANSFERS.map((t, i) => (
          <li
            key={t.name}
            className="flex items-center gap-3 rounded-[10px] bg-white/5 p-3 ring-1 ring-white/6 transition-[opacity,transform] duration-300 ease-out"
            style={{ opacity: i < shown ? 1 : 0.25, transform: i < shown ? "none" : "translateY(4px)" }}
          >
            <span className="inline-flex size-8 items-center justify-center rounded-[8px] bg-black/35 text-stage-ink-2 [&>svg]:size-4">{t.icon}</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-ui-sm">{t.name}</span>
              <span className="block text-ui-xs text-stage-ink-3">{t.meta}</span>
            </span>
            {i < shown ? <Check className="size-4 text-done" /> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

const WALLS: readonly Wallpaper[] = ["dusk", "peacock", "meadow"];
const ACCENTS = ["var(--color-peacock-glow)", "var(--color-tint-rose)", "var(--color-tint-amber)", "var(--color-tint-blue)"] as const;

export interface AppearanceCycle {
  step: number;
  wall: Wallpaper;
  accent: string;
}

/** Steps through wallpapers and accents; share it with the window so its wallpaper follows. */
export function useAppearanceCycle(playing: boolean): AppearanceCycle {
  const [step] = useStepper(WALLS.length * 2, 1600, playing);
  return { step, wall: WALLS[Math.floor(step / 2) % WALLS.length], accent: ACCENTS[step % ACCENTS.length] };
}

/** Settings → Appearance: wallpaper, accent and glass strength. */
export function AppearanceView({ cycle }: { cycle: AppearanceCycle }): ReactNode {
  const { step, wall, accent } = cycle;
  return (
    <div className="flex size-full flex-col gap-4 bg-[rgb(18_18_22/0.72)] p-5">
      <p className="text-ui font-medium">Appearance</p>
      <div className="flex flex-col gap-2">
        <p className="text-ui-xs text-stage-ink-3">Wallpaper</p>
        <div className="grid grid-cols-3 gap-2">
          {WALLS.map((w) => (
            <span
              key={w}
              className={cn(
                "h-16 rounded-[10px] ring-2 transition-[box-shadow] duration-300",
                WALL_CLASS[w],
                w === wall ? "ring-[var(--accent)]" : "ring-transparent",
              )}
              style={{ ["--accent" as string]: accent }}
            />
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-ui-xs text-stage-ink-3">Accent</p>
        <div className="flex gap-2">
          {ACCENTS.map((a) => (
            <span
              key={a}
              className={cn("size-6 rounded-full transition-transform duration-200", a === accent ? "scale-110 ring-2 ring-white/70" : "scale-100")}
              style={{ background: a }}
            />
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-ui-xs text-stage-ink-3">Glass strength</p>
        <div className="relative h-1.5 rounded-full bg-white/10">
          <span
            className="absolute inset-y-0 left-0 w-full origin-left rounded-full transition-transform duration-700 ease-out"
            style={{ background: accent, transform: `scaleX(${0.35 + (step % 3) * 0.2})` }}
          />
        </div>
      </div>
      <Composer text="Make the accent peacock blue" chips={["High"]} className="mt-auto" />
    </div>
  );
}
