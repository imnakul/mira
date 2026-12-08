"use client";

import type { ComponentType } from "react";
import type { TileId } from "@/data/landing";
import { AutomationsDemo, ContinueDemo, MonosDemo, PickerDemo, QueueDemo } from "./agents";
import { ImproveDemo, McpDemo, NotesDemo, OverviewDemo, PickDemo, VisualDemo } from "./chat";
import type { DemoProps } from "./kit";
import { ApproveDemo, AccentDemo, FilesDemo, HibernateDemo, InspectorDemo, LiveUpdateDemo, PcNotifyDemo, ProcessDemo, ShareDemo, TracingDemo, WakeDemo } from "./phone-hood";
import { ActivityBothDemo, AsideDemo, AskDemo, ClickUpDemo, GitHubDemo, HashTaskDemo, HourlyDemo, ProjectsDemo } from "./plan-day";

/** One demo per bento tile. Every tile on the page is fed from here. */
export const TILE_DEMOS: Record<TileId, ComponentType<DemoProps>> = {
  picker: PickerDemo,
  continue: ContinueDemo,
  monos: MonosDemo,
  automations: AutomationsDemo,
  queue: QueueDemo,
  visual: VisualDemo,
  pick: PickDemo,
  overview: OverviewDemo,
  improve: ImproveDemo,
  mcp: McpDemo,
  notes: NotesDemo,
  clickup: ClickUpDemo,
  hashtask: HashTaskDemo,
  github: GitHubDemo,
  projects: ProjectsDemo,
  "activity-both": ActivityBothDemo,
  hourly: HourlyDemo,
  ask: AskDemo,
  aside: AsideDemo,
  approve: ApproveDemo,
  share: ShareDemo,
  files: FilesDemo,
  wake: WakeDemo,
  "pc-notify": PcNotifyDemo,
  "live-update": LiveUpdateDemo,
  process: ProcessDemo,
  tracing: TracingDemo,
  inspector: InspectorDemo,
  hibernate: HibernateDemo,
  accent: AccentDemo,
};
