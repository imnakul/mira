"use client";

import type { ReactNode } from "react";
import { ONE_WINDOW } from "@/data/landing";
import { Activity, Globe, MessagesSquare, PenTool, Smartphone } from "@/ui";
import { useVariant } from "../variants/useVariant";
import {
  ActivityDemo,
  ActivityVisual,
  AgentSwitchDemo,
  AgentsVisual,
  BrowserDemo,
  BrowserVisual,
  HxActivity,
  HxAgents,
  HxBrowser,
  HxPhone,
  HxWhiteboard,
  PhoneShareDemo,
  PhoneVisual,
  WhiteboardDemo,
  WhiteboardVisual,
} from "@/ui/mock";
import { type ShowcaseFeature, ShowcaseSection } from "../showcase/ShowcaseSection";

type FeatureId = (typeof ONE_WINDOW.features)[number]["id"];

const PARTS: Record<FeatureId, Pick<ShowcaseFeature, "Demo" | "icon" | "label" | "harness" | "Visual">> = {
  agents: { Demo: AgentSwitchDemo, icon: <MessagesSquare />, label: "the agent switch", harness: { View: HxAgents, focus: { x: 0, y: 0, w: 960 }, anchor: "tl" }, Visual: AgentsVisual },
  whiteboard: { Demo: WhiteboardDemo, icon: <PenTool />, label: "the whiteboard drawing", harness: { View: HxWhiteboard, focus: { x: 560, y: 0, w: 880 }, anchor: "tr" }, Visual: WhiteboardVisual },
  browser: { Demo: BrowserDemo, icon: <Globe />, label: "the browser pick", harness: { View: HxBrowser, focus: { x: 0, y: 0, w: 820 }, anchor: "tl" }, Visual: BrowserVisual },
  activity: { Demo: ActivityDemo, icon: <Activity />, label: "the day filling in", harness: { View: HxActivity, focus: { x: 0, y: 0, w: 1000 }, anchor: "tl" }, Visual: ActivityVisual },
  phone: { Demo: PhoneShareDemo, icon: <Smartphone />, label: "the file going to the phone", harness: { View: HxPhone, focus: { x: 140, y: 0, w: 1300 }, anchor: "tr" }, Visual: PhoneVisual },
};

/** The five features we lead with: agents, whiteboard, browser, activity, phone. */
export function OneWindowSection(): ReactNode {
  const wall = useVariant("phwall");
  return (
    <div className="contents" data-ph-wall={wall === "desktop" || wall === "mix" ? "desk-dusk" : wall}>
      <ShowcaseSection id="one-window" {...ONE_WINDOW} features={ONE_WINDOW.features.map((f) => ({ ...f, ...PARTS[f.id] }))} />
    </div>
  );
}
