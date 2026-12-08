"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { type ReactNode, useEffect, useSyncExternalStore } from "react";
import { REST_OF_DESK } from "@/data/landing";
import { cn, GlidingTabs, INTRO_GAP, Reveal, Section, SectionIntro } from "@/ui";
import { HxEditor, HxGit, HxIssues, HxLook, HxMcp, HxPlan, HxTheme, HxWallpaper, HxWindows, HxZen } from "@/ui/mock";
import { FocusGrid, type GridFeature } from "../showcase/ShowcaseSection";
import { SLIDE_SWAP, useSwapDirection } from "@/ui/motion";
import { useScrollToId } from "../scroll";
import { useVariant } from "../variants/useVariant";
import { AllFeaturesLink } from "./MoreParts";

type TabId = (typeof REST_OF_DESK.tabs)[number]["id"];
const TAB_IDS = REST_OF_DESK.tabs.map((t) => t.id) as readonly TabId[];
const FIRST: TabId = TAB_IDS[0];

const HARNESS: Record<string, GridFeature["harness"]> = {
  git: { View: HxGit, focus: { x: 256, y: 40, w: 1040 }, anchor: "tl" },
  plan: { View: HxPlan, focus: { x: 256, y: 40, w: 760 }, anchor: "tl" },
  issues: { View: HxIssues, focus: { x: 256, y: 40, w: 900 }, anchor: "tl" },
  mcp: { View: HxMcp, focus: { x: 256, y: 40, w: 860 }, anchor: "tl" },
  editor: { View: HxEditor, focus: { x: 256, y: 40, w: 1184 }, anchor: "tl" },
  wallpaper: { View: HxWallpaper, focus: { x: 256, y: 40, w: 920 }, anchor: "tl" },
  theme: { View: HxTheme, focus: { x: 256, y: 40, w: 980 }, anchor: "tl" },
  zen: { View: HxZen, focus: { x: 0, y: 0, w: 1440 }, anchor: "tl" },
  look: { View: HxLook, focus: { x: 256, y: 40, w: 1184 }, anchor: "tl" },
  windows: { View: HxWindows, focus: { x: 860, y: 40, w: 580 }, anchor: "tr" },
};

/* The open tab lives in the URL hash, so /#make-it-yours opens that tab. */
function subscribe(on: () => void): () => void {
  window.addEventListener("hashchange", on);
  return () => window.removeEventListener("hashchange", on);
}
function readTab(): TabId {
  const hash = window.location.hash.slice(1);
  return (TAB_IDS as readonly string[]).includes(hash) ? (hash as TabId) : FIRST;
}

/** Sheet section 7, "Also included": a plain list, no pictures. */
function Extras(): ReactNode {
  return (
    <ul className="grid gap-px overflow-hidden rounded-tile bg-hairline ring-1 ring-hairline sm:grid-cols-2 lg:grid-cols-3">
      {REST_OF_DESK.extras.map((x) => (
        <li key={x.title} className="flex flex-col gap-1 bg-pearl-2 p-6">
          <span className="text-body font-medium text-ink">{x.title}</span>
          <span className="text-small text-ink-2">{x.line}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Sheet sections 3, 6 and 7 as one section with tabs. Only the open tab is mounted; a switch
 * is the hero's SLIDE_SWAP (fade plus a 12px slide toward the new tab).
 * Temporary: Sections = With new.
 */
export function DeskTabs({ total }: { total?: number }): ReactNode {
  const heading = useVariant("heading");
  const tab = useSyncExternalStore(subscribe, readTab, () => FIRST);
  const scrollTo = useScrollToId();
  const index = TAB_IDS.indexOf(tab);
  const open = REST_OF_DESK.tabs[index];
  const dir = useSwapDirection(index, TAB_IDS.length);

  // The section mounts after hydration, so the browser's own jump to #make-it-yours missed it.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if ((TAB_IDS as readonly string[]).includes(hash)) scrollTo("rest-of-desk", true);
    // Only on first mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const select = (next: TabId): void => {
    history.replaceState(null, "", `${window.location.pathname}${window.location.search}#${next}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  };

  return (
    <Section id="rest-of-desk" ariaLabel={REST_OF_DESK.tag} className="hari-paper overflow-x-clip">
      {TAB_IDS.map((id) => (
        <span key={id} id={id} aria-hidden className="block size-0" />
      ))}
      <Reveal>
        <SectionIntro
          variant={heading}
          tag={REST_OF_DESK.tag}
          title={heading === "big" ? REST_OF_DESK.title : REST_OF_DESK.duo.title}
          sub={REST_OF_DESK.sub}
          line={REST_OF_DESK.duo.line}
        />
      </Reveal>
      <div className={cn(INTRO_GAP[heading], "flex justify-center")}>
        <GlidingTabs
          options={REST_OF_DESK.tabs.map((t) => ({ id: t.id, label: t.label }))}
          value={tab}
          onChange={select}
          layoutId="desk-tab"
          ariaLabel="What else Hari does"
          panelIdPrefix="desk"
        />
      </div>
      {/* Only the open tab is on the page (like the hero): the old one fades and slides out in
          the same grid cell while the new one comes in. Card tabs share one height; Everything
          else is shorter, so the section shrinks once the old tab has left. */}
      <div className="mt-10 grid">
        <AnimatePresence initial={false} custom={dir}>
          <m.div
            key={open.id}
            id={`desk-${open.id}`}
            role="tabpanel"
            aria-label={open.label}
            custom={dir}
            {...SLIDE_SWAP}
            className="col-start-1 row-start-1 self-start"
          >
            {open.features.length > 0 ? (
              <FocusGrid features={open.features.map((f) => ({ ...f, harness: HARNESS[f.id] }))} cards="harness" />
            ) : (
              <Extras />
            )}
          </m.div>
        </AnimatePresence>
      </div>
      {/* The page's one link to the full list: after the last feature grid. */}
      <AllFeaturesLink count={total} />
    </Section>
  );
}
