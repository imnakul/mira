"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { ON_YOUR_PHONE } from "@/data/landing";
import { ChevronLeft, ChevronRight, cn, FocusTile, INTRO_GAP, ListPreview, Reveal, Section, SectionIntro, VisualBackdrop } from "@/ui";
import { PhApps, PhComputer, PhoneStage, PhQuickTiles, PhRecent, PhShare } from "@/ui/mock";
import { useVariant, useVariants } from "../variants/useVariant";

type Card = (typeof ON_YOUR_PHONE.cards)[number];
type CardId = Card["id"];

const SCREENS: Record<CardId, () => ReactNode> = {
  share: () => <PhShare fresh={1400} />,
  computer: PhComputer,
  apps: PhApps,
  recent: () => <PhRecent />,
  tiles: PhQuickTiles,
};

/** The "Desktop" phone wall: the colourful desktop wallpapers, one per card. */
/** Five different hues, so no two neighbouring cards match: purple, orange, blue on top; green, orange below. */
const DESKTOP_WALLS = ["desk-dusk", "desk-sunset", "desk-moon", "desk-rain", "desk-sunset"] as const;
/** "Mix": every card its own wallpaper, desktop and phone ones together. */
const MIX_WALLS = ["desk-dusk", "desk-sunset", "feather", "desk-moon", "garden"] as const;

/** Three narrow cards, then two wide ones. Phones: one card per row. */
const SPANS = ["md:col-span-4", "md:col-span-4", "md:col-span-4", "md:col-span-6", "md:col-span-6"] as const;

type Stage = "well" | "glow" | "dark";

function useWall(): (i: number) => string {
  const wall = useVariant("phwall");
  return (i) => (wall === "mix" ? MIX_WALLS[i] : wall === "desktop" ? DESKTOP_WALLS[i] : wall);
}

/**
 * Hari on your phone: the Android app, rebuilt in code, one screen per card. `stage`:
 * `well` is the same card as every other section; `glow` adds a blue glow from the bottom on the dark
 * page (made to light a phone rising from the card edge); `dark` keeps the dark stage always.
 * Layouts (temporary switch `phlayout`): `bento` 3 + 2 cards, `tall` a swipe row of portrait
 * cards, `switcher` one phone beside a list, `stack` full-width cards that stack while scrolling.
 */
export function PhoneSection({ stage = "well" }: { stage?: Stage }): ReactNode {
  const { heading, phlayout, lcards, phscheme } = useVariants();
  return (
    <Section id="phone" ariaLabel={ON_YOUR_PHONE.tag} className="hari-paper overflow-x-clip" data-lcards={lcards} data-phscheme={phscheme}>
      <Reveal>
        <SectionIntro
          variant={heading}
          tag={ON_YOUR_PHONE.tag}
          title={heading === "big" ? ON_YOUR_PHONE.title : ON_YOUR_PHONE.duo.title}
          sub={ON_YOUR_PHONE.sub}
          line={ON_YOUR_PHONE.duo.line}
        />
      </Reveal>
      <div className={INTRO_GAP[heading]}>
        {phlayout === "tall" ? (
          <TallRow stage={stage} />
        ) : phlayout === "switcher" ? (
          <Switcher />
        ) : phlayout === "stack" ? (
          <Stack />
        ) : (
          <BentoGrid stage={stage} />
        )}
      </div>
    </Section>
  );
}

/** One card: the caption on top (phone rising from the bottom edge) or at the bottom (phone fading above it), as `phcap` says. */
function PhoneCard({ c, i, stage, wide, tall = false }: { c: Card; i: number; stage: Stage; wide: boolean; tall?: boolean }): ReactNode {
  const { hxmotion, hxgrain, phcap } = useVariants();
  const wallOf = useWall();
  const Screen = SCREENS[c.id];
  const bottom = phcap === "bottom";
  const fit = tall ? 0.84 : wide ? 0.54 : 0.8;
  return (
    <div className="contents" data-ph-wall={wallOf(i)}>
      <FocusTile title={c.title} line={c.line} place={bottom ? "bottom" : "top"} tone={stage === "well" ? "well" : stage === "glow" ? "phone" : "dark"} wide={wide} size={tall ? "tall" : "md"}>
        <PhoneStage motion={hxmotion} fit={fit} max={tall ? 0.9 : 0.86} top={bottom ? 32 : wide ? 92 : 120} fade={bottom ? "caption" : "edge"}>
          <Screen />
        </PhoneStage>
        {hxgrain === "1" ? <VisualBackdrop kind="grain" className="hari-hx-grain" /> : null}
      </FocusTile>
    </div>
  );
}

function BentoGrid({ stage }: { stage: Stage }): ReactNode {
  return (
    <div className="grid gap-4 md:grid-cols-12">
      {ON_YOUR_PHONE.cards.map((c, i) => (
        <Reveal key={c.id} delay={(i % 3) * 0.06} className={SPANS[i]}>
          <PhoneCard c={c} i={i} stage={stage} wide={i > 2} />
        </Reveal>
      ))}
    </div>
  );
}

/** Portrait cards in a row you swipe (scroll snap); arrows for mouse users. The row runs to the screen edges, so the next card peeks in. */
function TallRow({ stage }: { stage: Stage }): ReactNode {
  const row = useRef<HTMLDivElement>(null);
  const [ends, setEnds] = useState({ start: true, end: false });
  useEffect(() => {
    const node = row.current;
    if (!node) return;
    const update = (): void => setEnds({ start: node.scrollLeft < 8, end: node.scrollLeft + node.clientWidth > node.scrollWidth - 8 });
    update();
    node.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      node.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  const step = (dir: 1 | -1): void => {
    const node = row.current;
    const card = node?.firstElementChild as HTMLElement | null;
    if (!node || !card) return;
    node.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: "smooth" });
  };
  const arrow = "hari-press hari-well inline-flex size-10 items-center justify-center rounded-full text-ink-2 ring-1 ring-hairline transition-opacity hover:text-ink disabled:opacity-40";
  return (
    <div>
      <div
        ref={row}
        tabIndex={0}
        aria-label="Phone features, scroll sideways"
        className="hari-no-scrollbar hari-bleed-row -mb-8 -mt-2 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-10 pt-2"
      >
        {ON_YOUR_PHONE.cards.map((c, i) => (
          <Reveal key={c.id} delay={Math.min(i, 3) * 0.06} className="w-[84%] shrink-0 snap-start sm:w-[22rem]">
            <PhoneCard c={c} i={i} stage={stage} wide={false} tall />
          </Reveal>
        ))}
      </div>
      <div className="mt-5 flex justify-end gap-2">
        <button type="button" aria-label="Previous" disabled={ends.start} onClick={() => step(-1)} className={arrow}>
          <ChevronLeft className="size-4" />
        </button>
        <button type="button" aria-label="Next" disabled={ends.end} onClick={() => step(1)} className={arrow}>
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  );
}

/** One phone, five screens: a list on the left picks the screen, like the small-things list. */
function Switcher(): ReactNode {
  const { hxmotion } = useVariants();
  const wallOf = useWall();
  const items = ON_YOUR_PHONE.cards.map((c) => ({ id: c.id, title: c.title.replace(/\.$/, ""), line: c.line }));
  return (
    <ListPreview
      label="What the phone app does"
      items={items}
      tall
      renderPreview={(id) => {
        const i = ON_YOUR_PHONE.cards.findIndex((c) => c.id === id);
        const Screen = SCREENS[id as CardId];
        return (
          <div data-ph-wall={wallOf(i)} className="hari-ph-stage-auto relative h-[30rem] overflow-hidden rounded-tile md:h-full">
            <PhoneStage motion={hxmotion} fit={0.5} max={0.86} top={40}>
              <Screen />
            </PhoneStage>
          </div>
        );
      }}
    />
  );
}

/** Full-width cards, caption left and phone right, that stick and stack while you scroll. */
function Stack(): ReactNode {
  const { hxmotion } = useVariants();
  const wallOf = useWall();
  return (
    <div className="flex flex-col gap-6">
      {ON_YOUR_PHONE.cards.map((c, i) => {
        const Screen = SCREENS[c.id];
        return (
          <div key={c.id} className="sticky" style={{ top: `calc(6rem + ${i * 1.25}rem)` }}>
            <div
              data-ph-wall={wallOf(i)}
              className="hari-ph-stage-auto relative flex h-[32rem] flex-col overflow-hidden rounded-tile shadow-float md:h-[30rem] md:flex-row"
            >
              <div className="p-6 md:flex md:w-1/2 md:flex-col md:justify-center md:p-12">
                <p className="text-pretty text-lead md:text-heading">
                  <span className="font-medium text-ink">{c.title}</span> <span className="text-ink-3">{c.line}</span>
                </p>
              </div>
              <div className="relative flex-1">
                <PhoneStage motion={hxmotion} fit={0.62} max={0.8} top={48}>
                  <Screen />
                </PhoneStage>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
