export const SITE_URL: string = (
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://hari.nakulsrivastava.com"
);

export const HARI_GITHUB_OWNER = "imnakul";
export const HARI_APP_REPO_NAME =
  "hari---Multiagent-Harness-with-Task-Session-Manager";
export const HARI_GITHUB_REPO_URL = `https://github.com/${HARI_GITHUB_OWNER}/${HARI_APP_REPO_NAME}`;
export const HARI_RELEASES_URL = `${HARI_GITHUB_REPO_URL}/releases`;
export const HARI_LATEST_RELEASE_URL = `${HARI_GITHUB_REPO_URL}/releases/latest`;
export const HARI_LANDING_REPO_URL = `https://github.com/${HARI_GITHUB_OWNER}/hari-landing`;

export const AUTHOR = {
  name: "Nakul Srivastava",
  url: "https://nakulsrivastava.com",
  github: "https://github.com/imnakul",
} as const;

export const SITE_META = {
  name: "Hari",
  shortTitle: "Hari: everything you work with, in one window",
  tagline: "Everything you work with, in one window.",
  description:
    "Hari puts every AI coding agent, your tasks, a browser, a whiteboard and your phone in one window on Windows and Android. Run Claude Code, Codex, Cursor, Grok, OpenCode and more side by side, with your own subscriptions. Free and MIT.",
  keywords: [
    "Hari",
    "Hari AI harness",
    "multi-agent coding harness",
    "Claude Code GUI Windows",
    "Codex Desktop Windows",
    "AI coding workspace",
    "Zen mode coding agents",
    "Focus mode multi-agent",
    "Excalidraw AI whiteboard",
    "Android remote PC control Wake on LAN",
    "MonoCode Windows fork",
    "ConPTY Claude Interactive",
    "ClickUp AI session manager",
    "free AI agent harness",
  ],
} as const;

export const HARI_STATS = {
  localFeaturesCount: "470+",
  providersCount: "13",
  forkCommitsAhead: "583+",
  priceLabel: "Free · MIT",
} as const;
