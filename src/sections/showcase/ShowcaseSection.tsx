"use client";

import type { ReactNode } from "react";
import {
  BentoCard,
  BentoPane,
  cn,
  type CropFocus,
  CropView,
  FeatureCell,
  type FeatureTint,
  FocusTile,
  INTRO_GAP,
  Reveal,
  Section,
  SectionIntro,
  Spotlight,
  type SpotlightWall,
  VisualBackdrop,
} from "@/ui";
import type { InViewLoop } from "@/ui/motion";
import { useVariant, useVariants } from "../variants/useVariant";

export interface ShowcaseFeature {
  id: string;
  tag: string;
  tint: FeatureTint;
  title: string;
  line: string;
  /** Round 3 cards: a shorter line, so title and line fit in two lines. */
  short: string;
  bullets: readonly string[];
  wall: SpotlightWall;
  /** What the demo shows, for the pause button ("the agent switch"). */
  label: string;
  icon: ReactNode;
  Demo: (props: { loop: InViewLoop }) => ReactNode;
  /** Cards = Harness: the full Hari window, zoomed into this feature's area. */
  harness: { View: () => ReactNode; focus: CropFocus; anchor: "tl" | "tr" };
  /** Cards = Visual: an abstract picture of what the feature does. */
  Visual: () => ReactNode;
}

interface ShowcaseSectionProps {
  id: string;
  tag: string;
  title: string;
  sub: string;
  /** Two-tone heading copy: the title, then the grey answer line. */
  duo: { title: string; line: string };
  features: readonly ShowcaseFeature[];
}

function Visual({ feature, inset }: { feature: ShowcaseFeature; inset?: boolean }): ReactNode {
  const { Demo } = feature;
  return (
    <Spotlight wall={feature.wall} label={feature.label} inset={inset}>
      {(loop) => <Demo loop={loop} />}
    </Spotlight>
  );
}

/** Bigger crop: card text is drawn at 85% or more of its real size (about 11–12px for 13–14px UI text). */
const ZOOM_MIN_SCALE = 0.72;

/** Structured bento for five tiles: 7|5, 5|7, then one full row. */
const FOCUS_SPANS = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7", "md:col-span-12"] as const;

/** What a harness card needs: the copy and the cropped window. The visual is optional. */
export type GridFeature = Pick<ShowcaseFeature, "id" | "title" | "line" | "short" | "tint" | "harness"> & { Visual?: () => ReactNode };

/** The harness bento: 7|5, 5|7, then one full row. Shared by every harness section. */
export function FocusGrid({ features, cards, className }: { features: readonly GridFeature[]; cards: "harness" | "visual"; className?: string }): ReactNode {
  const { cardsv, hxmotion, hxspot, vbg, hxgrain, fade, lcards, lwall, vzoom } = useVariants();
  return (
    <div data-cards-version={cardsv} data-fade={fade} data-lcards={lcards} data-lwall={lwall} className={cn("grid gap-4 md:grid-cols-12", className)}>
      {features.map((f, i) => {
        const { View, focus, anchor } = f.harness;
        const { Visual: Picture } = f;
        return (
          <Reveal key={f.id} delay={(i % 2) * 0.06} className={FOCUS_SPANS[i % FOCUS_SPANS.length]}>
            <FocusTile title={f.title} line={cardsv === "new" ? f.line : f.short} wide={cardsv === "r3"}>
              {cards === "harness" || !Picture ? (
                <>
                <CropView
                  key={cardsv + hxmotion + hxspot + vzoom}
                  focus={focus}
                  anchor={anchor}
                  version={cardsv}
                  motion={hxmotion}
                  spot={hxspot === "spot"}
                  minScale={vzoom === "on" ? ZOOM_MIN_SCALE : undefined}
                >
                  <View />
                </CropView>
                {hxgrain === "1" ? <VisualBackdrop kind="grain" tint={f.tint} className="hari-hx-grain" /> : null}
                </>
              ) : (
                <>
                  <VisualBackdrop kind={vbg} tint={f.tint} />
                  <Picture />
                </>
              )}
            </FocusTile>
          </Reveal>
        );
      })}
    </div>
  );
}

/**
 * Temporary `cards` variant: current (the `pattern` layouts below), harness (the real
 * window, cropped per feature) or visual (abstract pictures), both in a structured bento.
 * Temporary `pattern` variant. grid: two columns with dashed dividers. wide: one pane,
 * the first card wide (text left, visual right), then pairs. Every card keeps its whole wallpaper.
 */
export function ShowcaseSection({ id, tag, title, sub, duo, features }: ShowcaseSectionProps): ReactNode {
  const cards = useVariant("cards");
  const pattern = useVariant("pattern");
  const heading = useVariant("heading");
  const odd = features.length % 2 === 1;
  return (
    <Section id={id} ariaLabel={tag} className="hari-paper overflow-x-clip">
      <Reveal>
        <SectionIntro variant={heading} tag={tag} title={heading === "big" ? title : duo.title} sub={sub} line={duo.line} />
      </Reveal>

      {cards !== "current" ? (
        <FocusGrid features={features} cards={cards} className={INTRO_GAP[heading]} />
      ) : pattern === "wide" ? (
        <Reveal>
          <BentoPane className={cn(INTRO_GAP[heading], "md:grid-cols-2")}>
            {features.map((f, i) => (
              <BentoCard
                key={f.id}
                title={f.title}
                line={f.line}
                icon={f.icon}
                tint={f.tint}
                layout={i === 0 ? "side" : "stack"}
                className={i === 0 ? "md:col-span-2" : undefined}
                visual={<Visual feature={f} inset />}
              />
            ))}
          </BentoPane>
        </Reveal>
      ) : (
        <div className={cn(INTRO_GAP[heading], "grid border-y border-dashed border-hairline md:grid-cols-2")}>
          {features.map((f, i) => (
            <FeatureCell
              key={f.id}
              title={f.title}
              line={f.line}
              visual={<Visual feature={f} />}
              className={
                odd && i === features.length - 1
                  ? "md:col-span-2 md:mx-auto md:w-1/2"
                  : `border-b border-dashed border-hairline ${i % 2 === 0 ? "md:border-r" : ""}`
              }
            />
          ))}
        </div>
      )}
    </Section>
  );
}
