import type { AgentScript } from "@/ui/mock";

/** Four agents working on this very landing page (the Focus-mode stage and hero). */
export const FOCUS_SCRIPTS: readonly AgentScript[] = [
  {
    provider: "claude",
    providerName: "Claude Code",
    model: "Opus 5.5",
    project: "hari-landing",
    projectTint: "var(--color-tint-purple)",
    title: "Hero tour loop",
    prompt: "Build the hero tour: the sidebar walks six views, 3.2s each.",
    elapsed: "4m 12s",
    lines: [
      { kind: "tool", text: "Read src/ui/mock/Window.tsx" },
      { kind: "edit", text: "Edit src/sections/hero/HeroTour.tsx +84" },
      { kind: "tool", text: "Bash npx tsc --noEmit" },
      { kind: "done", text: "Tour loops; pauses off screen." },
    ],
  },
  {
    provider: "codex",
    providerName: "Codex",
    model: "GPT-6 Codex",
    project: "mono-clone",
    projectTint: "var(--color-tint-teal)",
    title: "Share resumes uploads",
    prompt: "CU-412: make 1 GB shares resume after the phone sleeps.",
    elapsed: "11m 40s",
    endStatus: "needs",
    lines: [
      { kind: "tool", text: "Search resumable upload" },
      { kind: "edit", text: "Edit share/transfer.rs +46 -12" },
      { kind: "tool", text: "Run cargo test share::" },
      { kind: "text", text: "Ready to push. Approve?" },
    ],
  },
  {
    provider: "grok",
    providerName: "Grok",
    model: "Grok 5 Code",
    project: "rigorup-active",
    projectTint: "var(--color-tint-amber)",
    title: "Weekly plan screen",
    prompt: "Match the weekly plan cards to the new spacing scale.",
    elapsed: "2m 05s",
    lines: [
      { kind: "tool", text: "Read app/plan/WeekCard.tsx" },
      { kind: "edit", text: "Edit WeekCard.tsx +12 -9" },
      { kind: "done", text: "Spacing matches the scale." },
    ],
  },
  {
    provider: "opencode",
    providerName: "OpenCode",
    model: "Kimi K3",
    project: "mono-clone",
    projectTint: "var(--color-tint-teal)",
    title: "WebGL terminal font",
    prompt: "CU-419: the terminal font blurs at 125% scale. Fix it.",
    elapsed: "6m 31s",
    lines: [
      { kind: "tool", text: "Read terminal/webgl.ts" },
      { kind: "tool", text: "Search devicePixelRatio" },
      { kind: "edit", text: "Edit webgl.ts +7 -3" },
      { kind: "done", text: "Crisp at 100, 125 and 150%." },
    ],
  },
];

export const CONTINUE_SCRIPT: AgentScript = {
  provider: "antigravity",
  providerName: "Antigravity",
  model: "Gemini 3.5 Pro",
  project: "hari-landing",
  projectTint: "var(--color-tint-purple)",
  title: "Continued from Claude",
  prompt: "Pick up where Claude stopped and finish the marquee.",
  elapsed: "0m 48s",
  lines: [
    { kind: "text", text: "I have the last 40 messages and the diff." },
    { kind: "edit", text: "Edit ProviderMarquee.tsx +18" },
    { kind: "done", text: "Marquee loops with no seam." },
  ],
};
