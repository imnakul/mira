"use client";

import { type ReactNode, useEffect, useState } from "react";
import { ALL_TILES, CHAPTERS, type ChapterId } from "@/data/landing";
import { cn, GlidingTabs, Heading, Section, Text, type TileTone } from "@/ui";
import { BentoGrid, LiveTile } from "@/tiles/LiveTile";
import { useVariants } from "../variants/useVariant";
import { ChapterHeader } from "./ChapterHeader";
import { ChapterStage } from "./ChapterStage";

/* --------------------------- 1. Six chapters --------------------------- */

export function ChaptersLayout({ tone }: { tone: TileTone }): ReactNode {
  return (
    <>
      {CHAPTERS.map((chapter) => (
        <Section key={chapter.id} id={chapter.id} ariaLabel={chapter.label} className="hari-chapter scroll-mt-20">
          <div data-chapter={chapter.id} data-hour={chapter.hour}>
            <ChapterHeader chapter={chapter} />
            <ChapterStage chapter={chapter} className="mt-10 md:mt-14" />
            <BentoGrid tiles={chapter.tiles} tone={tone} wall={chapter.wall} className="mt-3 md:mt-4" />
          </div>
        </Section>
      ))}
    </>
  );
}

/* ------------- 2. One giant wall (kept, not on the page) ------------- */

export function WallLayout({ tone }: { tone: TileTone }): ReactNode {
  const firstOf = new Set(CHAPTERS.map((c) => c.tiles[0]?.id));
  return (
    <Section id="features" ariaLabel="Everything Hari does">
      <div className="max-w-[46rem]">
        <Heading as="h2" size="title" className="text-balance">
          Thirty things you&apos;ll use this week.
        </Heading>
        <Text size="lead" className="mt-4">
          Each tile is a working piece of Hari, rebuilt here so you can watch it run.
        </Text>
      </div>
      <div className={cn("mt-12 grid grid-cols-1 gap-3 md:grid-cols-6 md:gap-4", tone === "tray" && "hari-tray p-3 md:p-4")}>
        {ALL_TILES.map((tile) => {
          const chapter = CHAPTERS.find((c) => c.id === tile.chapter);
          return (
            <LiveTile
              key={tile.id}
              tile={tile}
              tone={tone}
              wall={chapter?.wall}
              anchorId={firstOf.has(tile.id) ? tile.chapter : undefined}
            />
          );
        })}
      </div>
    </Section>
  );
}

/* ------------- 3. Tabbed explorer (kept, not on the page) ------------- */

function isChapter(id: string): id is ChapterId {
  return CHAPTERS.some((c) => c.id === id);
}

export function TabsLayout({ tone }: { tone: TileTone }): ReactNode {
  const [active, setActive] = useState<ChapterId>("plan");
  const chapter = CHAPTERS.find((c) => c.id === active) ?? CHAPTERS[0];

  // Nav links point at chapter anchors; in this layout they select the tab.
  useEffect(() => {
    const onHash = (): void => {
      const id = window.location.hash.slice(1);
      if (isChapter(id)) setActive(id);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return (
    <Section id="features" ariaLabel="Everything Hari does">
      {CHAPTERS.map((c) => (
        <span key={c.id} id={c.id} aria-hidden className="block scroll-mt-24" />
      ))}
      <div className="flex justify-center">
        <div className="hari-no-scrollbar max-w-full overflow-x-auto">
          <GlidingTabs
            options={CHAPTERS.map((c) => ({ id: c.id, label: c.label }))}
            value={active}
            onChange={setActive}
            layoutId="features-tabs"
            ariaLabel="Parts of your day"
            panelIdPrefix="features-panel"
          />
        </div>
      </div>
      <div id={`features-panel-${chapter.id}`} role="tabpanel" className="mt-12">
        <ChapterHeader chapter={chapter} />
        <ChapterStage key={chapter.id} chapter={chapter} className="mt-10 md:mt-14" />
        <BentoGrid key={`${chapter.id}-tiles`} tiles={chapter.tiles} tone={tone} wall={chapter.wall} className="mt-3 md:mt-4" />
      </div>
    </Section>
  );
}

/** Features in depth, as six chapters (hidden on the page for now). */
export function FeaturesSection(): ReactNode {
  const { bento } = useVariants();
  const tone: TileTone = bento === "tray" ? "tray" : "light";
  return <ChaptersLayout tone={tone} />;
}
