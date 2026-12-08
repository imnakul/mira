"use client";

import type { ReactNode } from "react";
import { TINY_THINGS, type TinyThingId } from "@/data/landing";
import { Heading, ListPreview, ScaleFrame, Section, Stage, Text } from "@/ui";
import { TINY_DEMOS } from "@/tiles/tiny";

function Preview({ id, playing }: { id: string; playing: boolean }): ReactNode {
  const Demo = TINY_DEMOS[id as TinyThingId];
  return (
    <Stage wall="dusk" inset={false} className="h-full">
      <div data-playing={playing} aria-hidden className="flex h-full items-center">
        <ScaleFrame width={520} height={330} max={1.35}>
          <Demo playing={playing} />
        </ScaleFrame>
      </div>
    </Stage>
  );
}

/** Small things, every day: a list on the left, the selected one playing on the right. */
export function SmallThings(): ReactNode {
  return (
    <Section id="small-things" ariaLabel="Small things, every day">
      <div className="relative mb-10 max-w-[36rem] md:mb-14">
        <Heading>Small things, every day.</Heading>
        <Text size="lead" tone="muted" className="mt-4">
          The details you notice on day three, and miss anywhere else.
        </Text>
      </div>
      <ListPreview items={TINY_THINGS} renderPreview={(id, playing) => <Preview id={id} playing={playing} />} label="Small things" />
    </Section>
  );
}
