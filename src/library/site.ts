/** Where Murli UI lives. Agents copy files from here. */
export const REPO_URL = "https://github.com/imnakul/murli-ui";
export const REPO_RAW = "https://raw.githubusercontent.com/imnakul/murli-ui/main";
/** The live site. Every page URL, the sitemap and the share images build on it. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "https://murli-ui.nakulsrivastava.com") as string;
export const SITE = {
  name: "Murli UI",
  title: "Murli UI: premium UI components, live, with code and agent prompts",
  description:
    "Free, open-source React and Tailwind components with a premium feel: glass trays, bento grids, hero sections, accordions, tabs, marquees and motion. Each one is live, with its code, the research behind it and a prompt for Claude Code, Codex or Cursor.",
  keywords: [
    "Murli UI",
    "React components",
    "Tailwind CSS components",
    "premium UI components",
    "Next.js components",
    "UI component library",
    "glassmorphism",
    "bento grid",
    "hero section",
    "landing page components",
    "Motion animations",
    "AI coding agent prompts",
    "Claude Code UI",
    "copy paste components",
    "open source UI",
  ],
  author: { name: "Nakul Srivastava", url: "https://nakulsrivastava.com", github: "https://github.com/imnakul" },
} as const;
