"use client";

import type { ReactNode } from "react";
import { HERO } from "@/data/landing";
import type { HariReleaseInfo } from "@/lib/releases";
import { Container, Heading, Moon, Rays, type RaysKind, Text } from "@/ui";
import { useLocalTime } from "@/ui/motion";
import { HeroProps } from "../details/Props";
import { HeroStickers } from "../details/Stickers";
import { DownloadButtons } from "../DownloadButtons";
import { HeroAgentsRow } from "../ProviderMarquee";
import { useVariants } from "../variants/useVariant";
import { HeroCompare } from "./HeroCompare";
import { HeroHarness } from "./HeroHarness";
import { HeroLayers } from "./HeroLayers";
import { HeroTour } from "./HeroTour";

/** Splits a headline before its last sentence: the answer ("One window.") turns grey in dark. */
function TwoTone({ text }: { text: string }): ReactNode {
  const cut = text.lastIndexOf(". ", text.length - 2);
  if (cut < 0) return text;
  return (
    <>
      {text.slice(0, cut + 1)} <span className="hari-answer">{text.slice(cut + 2)}</span>
    </>
  );
}

/**
 * Headline, downloads, then the product. The headline is the page's largest
 * paint, so it renders without waiting for any motion.
 */
export function HeroSection({ release, rays = "beams" }: { release: HariReleaseInfo; rays?: RaysKind }): ReactNode {
  const { hero, stickers, props, headline, herosize, lhero, lwall, lrays, strip } = useVariants();
  const time = useLocalTime();
  const clock = time?.label ?? null;
  const night = time !== null && time.hour < 5;

  return (
    <section id="top" aria-labelledby="hero-title" data-lhero={lhero} data-lwall={lwall} className="hari-hero relative overflow-x-clip pb-20 pt-32 md:pb-28 md:pt-40">
      {lhero === "rays" || lhero === "both" ? <Rays kind={rays} lightTone={lrays} /> : null}
      {stickers === "1" ? <HeroStickers /> : null}
      {props === "1" ? <HeroProps /> : null}

      <Container className="relative">
        <div className="relative z-10 mx-auto max-w-[54rem] text-center">
          {night ? (
            <p className="hari-enter mb-5 inline-flex items-center gap-2 hari-liquid rounded-chip px-3.5 py-1.5 text-small text-ink">
              <Moon size={14} aria-hidden /> {HERO.night}
            </p>
          ) : null}
          <Heading as="h1" size={herosize === "h68" ? "display-sm" : "display"} id="hero-title" className="text-balance">
            <TwoTone text={HERO.titles[headline]} />
          </Heading>
          <Text size="lead" className="mx-auto mt-6 max-w-[40rem] text-pretty">
            {HERO.sub}
          </Text>
          <DownloadButtons release={release} className="mt-9" />
          {strip === "cta" ? <HeroAgentsRow className="mt-8" /> : null}
        </div>

        <div className="relative z-10 mt-14 md:mt-20">
          {hero === "harness" ? <HeroHarness /> : hero === "compare" ? <HeroCompare clock={clock} /> : hero === "layers" ? <HeroLayers clock={clock} /> : <HeroTour clock={clock} />}
        </div>
      </Container>
    </section>
  );
}
