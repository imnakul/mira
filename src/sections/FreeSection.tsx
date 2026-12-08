"use client";

import type { ReactNode } from "react";
import type { HariReleaseInfo } from "@/lib/releases";
import { BandBackdrop, HariEmblem, Heading, Rays, Text } from "@/ui";
import { DownloadButtons } from "./DownloadButtons";
import { useVariant, useVariants } from "./variants/useVariant";

/**
 * The page's closing band: the emblem, a hero-sized two-tone headline, one
 * plain line, then the downloads. Same build as the hero, so the page ends
 * where it started. `hero` (default) also reuses the hero's background: the blurred
 * wallpaper with the rays falling over it.
 */
export function FreeSection({ release }: { release: HariReleaseInfo }): ReactNode {
  const backdrop = useVariant("free");
  const ctaSize = useVariant("ctasize");
  const { lwall, lrays } = useVariants();
  if (backdrop === "hero") {
    return (
      <section id="free" aria-labelledby="free-title" data-lhero="both" data-lwall={lwall} className="hari-hero hari-hero-close relative overflow-hidden py-28 md:py-40">
        <Rays kind="beams" lightTone={lrays} />
        <div className="hari-container relative z-10 mx-auto flex max-w-[54rem] flex-col items-center text-center">
          <HariEmblem size={56} className="mb-8 drop-shadow-lg" />
          <Heading id="free-title" size={ctaSize === "cta-title" ? "title" : "display"}>
            Free, and yours. <span className="text-ink-3">Bring the agents you already pay for.</span>
          </Heading>
          <Text size="lead" className="mx-auto mt-6 max-w-[40rem] text-balance">
            Open source, no account, no markup. Your chats stay on your computer.
          </Text>
          <div id="download" className="mt-10 scroll-mt-28">
            <DownloadButtons release={release} />
          </div>
        </div>
      </section>
    );
  }
  return (
    <section id="free" aria-labelledby="free-title" className="relative overflow-hidden bg-stage py-32 md:py-48">
      <BandBackdrop kind={backdrop} />
      <div className="hari-container relative mx-auto flex max-w-[54rem] flex-col items-center text-center">
        <HariEmblem size={56} className="mb-8 drop-shadow-lg" />
        <Heading id="free-title" size={ctaSize === "cta-title" ? "title" : "display"} tone="stage">
          Free, and yours. <span className="text-stage-ink-3">Bring the agents you already pay for.</span>
        </Heading>
        <Text size="lead" tone="stage-muted" className="mx-auto mt-6 max-w-[40rem] text-balance">
          Open source, no account, no markup. Your chats stay on your computer.
        </Text>
        <div
          id="download"
          className="mt-10 scroll-mt-28 [&_.text-ink-2]:text-stage-ink-2 [&_.text-ink-3]:text-stage-ink-3 [&_p_a:hover]:text-stage-ink"
        >
          <DownloadButtons release={release} />
        </div>
      </div>
    </section>
  );
}
