"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";
import { BLUR_SWAP } from "@/ui/motion";
import type { Wallpaper } from "@/ui";
import {
  ActivityView,
  AppearanceView,
  BrowserView,
  Composer,
  FocusGrid,
  HariWindow,
  ShareDesktopView,
  Sidebar,
  TasksView,
  WhiteboardView,
  useAppearanceCycle,
  type HariView,
} from "@/ui/mock";
import { FOCUS_SCRIPTS } from "@/tiles/scripts";

/** The body of one Hari view, sized to fill the window's content area. */
export function ViewBody({ view, playing }: { view: HariView; playing: boolean }): ReactNode {
  switch (view) {
    case "chats":
      return <FocusGrid scripts={FOCUS_SCRIPTS} playing={playing} />;
    case "whiteboard":
      return (
        <div className="flex size-full flex-col">
          <WhiteboardView playing={playing} className="flex-1" />
          <div className="p-2">
            <Composer text="/whiteboard sketch the landing flow" chips={["High", "Standard"]} busy={playing} />
          </div>
        </div>
      );
    case "browser":
      return <BrowserView playing={playing} />;
    case "activity":
      return <ActivityView playing={playing} />;
    case "tasks":
      return <TasksView playing={playing} />;
    case "share":
      return <ShareDesktopView playing={playing} />;
    case "settings":
      return <SettingsBody playing={playing} />;
  }
}

function SettingsBody({ playing }: { playing: boolean }): ReactNode {
  const cycle = useAppearanceCycle(playing);
  return <AppearanceView cycle={cycle} />;
}

interface HariSceneProps {
  view: HariView;
  playing: boolean;
  /** Unique per instance (sidebar highlight). */
  id: string;
  wall?: Wallpaper;
  clock?: string | null;
  flyTarget?: boolean;
  /** Cross-fade with a blur bridge when the view changes. */
  animateSwap?: boolean;
}

/** A full Hari window showing one view: the building block of every stage. */
export function HariScene({ view, playing, id, wall = "dusk", clock, flyTarget, animateSwap }: HariSceneProps): ReactNode {
  return (
    <HariWindow wall={wall} clock={clock} sidebar={<Sidebar active={view} layoutId={`${id}-nav`} flyTarget={flyTarget} />}>
      {animateSwap ? (
        <AnimatePresence initial={false} mode="popLayout">
          <m.div key={view} className="absolute inset-0" {...BLUR_SWAP}>
            <ViewBody view={view} playing={playing} />
          </m.div>
        </AnimatePresence>
      ) : (
        <div className="absolute inset-0">
          <ViewBody view={view} playing={playing} />
        </div>
      )}
    </HariWindow>
  );
}
