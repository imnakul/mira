"use client";

import { type ReactNode, useRef } from "react";
import type { Chapter } from "@/data/landing";
import { cn, PauseButton, ScaleFrame, Stage, VideoSlot } from "@/ui";
import { useInViewLoop, useStepper } from "@/ui/motion";
import {
  AppearanceView,
  HariWindow,
  Notification,
  PhoneChats,
  PhoneFrame,
  Sidebar,
  useAppearanceCycle,
  type PhoneChat,
} from "@/ui/mock";
import { HariScene } from "./HariScene";

const PHONE_CHATS: readonly PhoneChat[] = [
  { provider: "codex", name: "Resumable 1 GB share", project: "mono-clone", status: "needs", line: "Wants to run git push" },
  { provider: "claude", name: "Hero tour loop", project: "hari-landing", status: "working", line: "Editing HeroTour.tsx" },
  { provider: "grok", name: "Weekly plan screen", project: "rigorup-active", status: "done", line: "Done in 6 min" },
  { provider: "opencode", name: "WebGL terminal font", project: "mono-clone", status: "idle", line: "Waiting for you" },
];

/** Phone + PC: the desktop's Share view, with the phone in front taking the approval. */
function PhoneScene({ chapter, playing }: { chapter: Chapter; playing: boolean }): ReactNode {
  const [step] = useStepper(4, 1500, playing);
  const s = playing ? step : 2;
  return (
    <div className="relative size-full">
      <div className="absolute inset-y-0 left-0 right-[230px]">
        <HariScene view="share" playing={playing} id="ch-phone" wall={chapter.wall} clock={chapter.time} />
      </div>
      {/* The PC ↔ phone line: one system, not two apps. */}
      <svg aria-hidden className="absolute left-[880px] top-[372px] h-10 w-[120px]" viewBox="0 0 120 40" fill="none">
        <path d="M2 20 C 40 4, 80 36, 118 20" stroke="var(--color-peacock-glow)" strokeWidth="2" strokeDasharray="4 6" strokeLinecap="round" className="hari-flow" />
      </svg>
      <PhoneFrame
        wall="peacock"
        clock={chapter.time}
        className="absolute right-8 top-[78px]"
        overlay={
          <Notification
            visible={s >= 1}
            provider="codex"
            title="Codex needs you"
            body="git push origin share-resume"
            actions={["Deny", "Approve"]}
            pressed={s >= 2 ? "Approve" : undefined}
          />
        }
      >
        <PhoneChats chats={PHONE_CHATS} />
      </PhoneFrame>
    </div>
  );
}

/** Make it yours: the window's own wallpaper follows the Appearance settings. */
function HoodScene({ chapter, playing }: { chapter: Chapter; playing: boolean }): ReactNode {
  const cycle = useAppearanceCycle(playing);
  return (
    <HariWindow wall={cycle.wall} clock={chapter.time} sidebar={<Sidebar active="settings" layoutId="ch-hood-nav" />}>
      <div className="absolute inset-0">
        <AppearanceView cycle={cycle} />
      </div>
    </HariWindow>
  );
}

function ChapterScene({ chapter, playing }: { chapter: Chapter; playing: boolean }): ReactNode {
  if (chapter.id === "phone") return <PhoneScene chapter={chapter} playing={playing} />;
  if (chapter.id === "hood") return <HoodScene chapter={chapter} playing={playing} />;
  return <HariScene view={chapter.view} playing={playing} id={`ch-${chapter.id}`} wall={chapter.wall} clock={chapter.time} />;
}

/**
 * The big dark stage for one chapter: a real screen recording when one exists,
 * otherwise the rebuilt Hari view at its true proportions (1280×780), playing only
 * while it's on screen.
 */
export function ChapterStage({ chapter, className }: { chapter: Chapter; className?: string }): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const loop = useInViewLoop(ref, 0.25);
  const label = `Hari, ${chapter.label}: ${chapter.sub}`;
  const hasClip = Boolean(chapter.clip?.mp4 || chapter.clip?.webm);
  return (
    <div ref={ref} className={cn("relative", className)}>
      <Stage wall={chapter.wall} ariaLabel={hasClip ? undefined : label}>
        <VideoSlot clip={chapter.clip} label={label}>
          <div data-playing={loop.playing}>
            <ScaleFrame width={1280} height={780} max={1}>
              <ChapterScene chapter={chapter} playing={loop.playing} />
            </ScaleFrame>
          </div>
        </VideoSlot>
      </Stage>
      {hasClip || loop.reduced ? null : (
        <PauseButton
          paused={loop.paused}
          onToggle={loop.togglePaused}
          label={`the ${chapter.label} demo`}
          className="absolute bottom-5 right-5 z-10 sm:bottom-8 sm:right-8 md:bottom-11 md:right-11"
        />
      )}
    </div>
  );
}
