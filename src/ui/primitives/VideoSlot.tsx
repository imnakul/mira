"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { cn } from "../cn";
import { useInViewLoop } from "../motion";
import { PauseButton } from "./PauseButton";

export interface ClipSource {
  mp4?: string;
  webm?: string;
  poster?: string;
}

interface VideoSlotProps {
  clip?: ClipSource;
  /** What the clip shows, for screen readers. */
  label: string;
  /** Shown when there is no clip yet: the rebuilt Hari view. */
  children: ReactNode;
  className?: string;
}

/**
 * A real screen recording when one exists (muted, inline, looping, lazy, plays only
 * in view, with a pause button); otherwise the rebuilt view passed as children.
 */
export function VideoSlot({ clip, label, children, className }: VideoSlotProps): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const loop = useInViewLoop(ref, 0.25);
  const hasClip = Boolean(clip?.mp4 || clip?.webm);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (loop.playing) void video.play().catch(() => undefined);
    else video.pause();
  }, [loop.playing]);

  if (!hasClip) return <div className={className}>{children}</div>;

  return (
    <div ref={ref} className={cn("relative", className)}>
      <video
        ref={videoRef}
        className="block h-auto w-full rounded-inner"
        poster={clip?.poster}
        muted
        playsInline
        loop
        preload="none"
        aria-label={label}
      >
        {clip?.webm ? <source src={clip.webm} type="video/webm" /> : null}
        {clip?.mp4 ? <source src={clip.mp4} type="video/mp4" /> : null}
      </video>
      <PauseButton paused={loop.paused} onToggle={loop.togglePaused} label={label} className="absolute bottom-3 right-3" />
    </div>
  );
}
