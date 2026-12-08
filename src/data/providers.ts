export type ProviderGlyphId =
  | "claude"
  | "codex"
  | "cursor"
  | "grok"
  | "opencode"
  | "antigravity"
  | "command-code"
  | "cline"
  | "pi"
  | "omp"
  | "fx"
  | "hermes"
  | "devin";

export interface HariProvider {
  id: ProviderGlyphId;
  name: string;
  tag: string;
  highlight: string;
}

/**
 * Exact 13 providers registered in `src/features/sessions/model/session.ts`
 * inside the Hari desktop app.
 */
export const HARI_PROVIDERS: readonly HariProvider[] = [
  {
    id: "claude",
    name: "Claude Code",
    tag: "Structured + ConPTY",
    highlight: "Multi-account transcript copy, live thinking display & folded-paste immunity",
  },
  {
    id: "codex",
    name: "Codex CLI",
    tag: "Native Resume",
    highlight: "Typed MCP config forms, native branch forks & full session discovery",
  },
  {
    id: "cursor",
    name: "Cursor",
    tag: "Composer & GPT",
    highlight: "Reasoning effort controls, model routing & shared workspace panes",
  },
  {
    id: "grok",
    name: "Grok Build",
    tag: "500k Context",
    highlight: "Extra-high reasoning depth with live context meter reporting",
  },
  {
    id: "opencode",
    name: "OpenCode",
    tag: "Free Models First",
    highlight: "Dedicated Free model grouping plus private Operator server support",
  },
  {
    id: "antigravity",
    name: "Antigravity CLI",
    tag: "Per-Family Quotas",
    highlight: "Inline 5-hour quota chips, custom agents & automated activity notes",
  },
  {
    id: "command-code",
    name: "Command Code",
    tag: "Headless & Quotas",
    highlight: "Free/plan-locked pills, 5h/weekly/monthly usage bars & AI helper support",
  },
  {
    id: "cline",
    name: "Cline",
    tag: "Multi-Model",
    highlight: "Integrated CLI bridge with unified approvals & session tree nesting",
  },
  {
    id: "pi",
    name: "Pi",
    tag: "Thinking Levels",
    highlight: "Unified effort selector & combined provider usage tracking",
  },
  {
    id: "omp",
    name: "omp",
    tag: "Thinking Levels",
    highlight: "Lightweight session routing inside Focus and Zen layouts",
  },
  {
    id: "fx",
    name: "fx",
    tag: "Fast Models",
    highlight: "Rapid coding turns inside split panes and Quick Composer",
  },
  {
    id: "hermes",
    name: "Hermes Agent",
    tag: "Configured CLI",
    highlight: "Full approval cards, tool folding & mobile live-update telemetry",
  },
  {
    id: "devin",
    name: "Devin",
    tag: "Adaptive",
    highlight: "Adaptive autonomous sessions alongside your local git worktrees",
  },
] as const;

export const PROVIDER_CAPABILITIES: readonly string[] = [
  "Multi-account switcher per provider with instant transcript migration",
  "Live 5-hour, weekly & monthly usage chips right in the bottom bar and phone",
  "Free vs. plan-locked model badges so you never hit surprise rate blocks",
  "Sidechats, native forks, Continue context cards & Second-opinion runs",
] as const;
