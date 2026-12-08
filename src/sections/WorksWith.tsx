import type { ReactNode } from "react";
import { HARI_PROVIDERS } from "@/data/providers";
import { WORKS_WITH } from "@/data/landing";
import {
  Bell,
  Clipboard,
  Cpu,
  GitBranch,
  Globe,
  Heading,
  ListChecks,
  LogoCluster,
  Monitor,
  Plug,
  Power,
  ProviderMark,
  Section,
  Share2,
  Smartphone,
  Text,
} from "@/ui";

type ColumnId = (typeof WORKS_WITH)[number]["id"];

const MARKS: Record<ColumnId, ReadonlyArray<{ id: string; label: string; mark: ReactNode }>> = {
  agents: HARI_PROVIDERS.slice(0, 5).map((p) => ({ id: p.id, label: p.name, mark: <ProviderMark id={p.id} name={p.name} size={20} /> })),
  tools: [
    { id: "clickup", label: "ClickUp", mark: <ListChecks /> },
    { id: "github", label: "GitHub", mark: <GitBranch /> },
    { id: "mcp", label: "MCP servers", mark: <Plug /> },
    { id: "aside", label: "Aside browser", mark: <Globe /> },
  ],
  phone: [
    { id: "android", label: "Android", mark: <Smartphone /> },
    { id: "share", label: "Share", mark: <Share2 /> },
    { id: "clipboard", label: "Clipboard", mark: <Clipboard /> },
    { id: "bell", label: "Notifications", mark: <Bell /> },
  ],
  pc: [
    { id: "windows", label: "Windows", mark: <Monitor /> },
    { id: "wake", label: "Wake-on-LAN", mark: <Power /> },
    { id: "process", label: "Process monitor", mark: <Cpu /> },
  ],
};

/** Works with what you already use: four columns, each with a small cluster of marks. */
export function WorksWith(): ReactNode {
  return (
    <Section id="works-with" ariaLabel="Works with what you already use">
      <Heading className="max-w-[30rem]">Works with what you already use.</Heading>
      <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {WORKS_WITH.map((col) => (
          <li key={col.id} className="border-t border-hairline pt-6">
            <LogoCluster items={MARKS[col.id]} />
            <h3 className="mt-5 font-display text-body font-semibold text-ink">{col.title}</h3>
            <Text size="small" tone="muted" className="mt-1.5">
              {col.line}
            </Text>
          </li>
        ))}
      </ul>
    </Section>
  );
}
