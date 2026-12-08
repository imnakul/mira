/**
 * All copy and content for the home page. Sections and tiles read from here;
 * nothing on the page hard-codes its own text. Plain words, sentence case.
 */
import type { HariView } from "@/ui/mock";
import type { AgentStatus, ClipSource, Wallpaper } from "@/ui";

export type ChapterId = "plan" | "agents" | "chat" | "phone" | "day" | "hood";

export type TileId =
  // agents
  | "picker"
  | "continue"
  | "monos"
  | "automations"
  | "queue"
  // around the chat
  | "visual"
  | "pick"
  | "overview"
  | "improve"
  | "mcp"
  | "notes"
  // plan & track
  | "clickup"
  | "hashtask"
  | "github"
  | "projects"
  // your day
  | "activity-both"
  | "hourly"
  | "ask"
  | "aside"
  // phone + pc
  | "approve"
  | "share"
  | "files"
  | "wake"
  | "pc-notify"
  | "live-update"
  // under the hood
  | "process"
  | "tracing"
  | "inspector"
  | "hibernate"
  | "accent";

export interface TileEntry {
  id: TileId;
  title: string;
  line: string;
  /** Column span on the 6-column desktop grid. */
  span: 2 | 3 | 4 | 6;
  clip?: ClipSource;
}

export interface Chapter {
  id: ChapterId;
  /** Short name for tabs, the rail and the expanding cards. */
  label: string;
  title: string;
  sub: string;
  /** "Replaces: …" — generic names, never other brands. */
  replaces: string;
  /** Where it sits in the visitor's day (Workday ruler look). */
  time: string;
  hour: number;
  view: HariView;
  /** Composer chip that jumps here (Composer jump look). */
  prompt: string;
  /** Words a typed prompt can match to land here. */
  keywords: readonly string[];
  status: AgentStatus;
  tint: string;
  wall: Wallpaper;
  /** A real screen recording for the stage; until then the rebuilt view plays. */
  clip?: ClipSource;
  tiles: readonly TileEntry[];
}

/** In the order of a workday, so the ruler reads top to bottom. */
export const CHAPTERS: readonly Chapter[] = [
  {
    id: "plan",
    label: "Plan",
    title: "Start the day from your tasks",
    sub: "Your ClickUp list and GitHub sit next to the chat. Pick a task and an agent starts on it.",
    replaces: "a task app, a git client",
    time: "9:10",
    hour: 9.17,
    view: "tasks",
    prompt: "# pick a ClickUp task",
    keywords: ["task", "clickup", "github", "plan", "board", "issue", "project", "#"],
    status: "idle",
    tint: "var(--color-tint-amber)",
    wall: "meadow",
    tiles: [
      { id: "clickup", title: "ClickUp, built in.", line: "Open a task and press Start session.", span: 3 },
      { id: "hashtask", title: "Type # for a task.", line: "It drops into the message with its details.", span: 3 },
      { id: "github", title: "GitHub and every repo.", line: "Changes, branches and pull requests across projects.", span: 4 },
      { id: "projects", title: "Projects with faces.", line: "Logos and colours so you know where you are.", span: 2 },
    ],
  },
  {
    id: "agents",
    label: "Agents",
    title: "Every AI agent, side by side",
    sub: "Run Claude, Codex, Grok, Antigravity and nine more at once. Watch them all, step in where one needs you.",
    replaces: "a chat tab for each AI, a separate terminal",
    time: "10:30",
    hour: 10.5,
    view: "chats",
    prompt: "run four agents on the hero",
    keywords: ["agent", "claude", "codex", "antigravity", "grok", "run", "four", "focus", "model", "bot", "mono"],
    status: "working",
    tint: "var(--color-tint-teal)",
    wall: "dusk",
    tiles: [
      { id: "picker", title: "Thirteen agents, one picker.", line: "Switch model, effort and access in the composer.", span: 2 },
      { id: "continue", title: "Continue with another agent.", line: "Hand the chat to a different AI and keep the context.", span: 4 },
      { id: "monos", title: "Sakhas stay on.", line: "Always-on bots that answer from your projects.", span: 2 },
      { id: "automations", title: "Automations.", line: "Prompts that run on a schedule, with a log of each run.", span: 2 },
      { id: "queue", title: "Queue and steer.", line: "Line up the next message, or nudge the one running.", span: 2 },
    ],
  },
  {
    id: "chat",
    label: "Whiteboard",
    title: "Everything around the chat",
    sub: "Agents draw on a whiteboard, answer with real UI, and see the page you point at in the built-in browser.",
    replaces: "a whiteboard app, a separate browser, a prompt doc",
    time: "11:40",
    hour: 11.67,
    view: "whiteboard",
    prompt: "/whiteboard sketch the flow",
    keywords: ["whiteboard", "draw", "sketch", "browser", "pick", "prompt", "notes", "mcp", "skill", "visual", "chart"],
    status: "working",
    tint: "var(--color-tint-purple)",
    wall: "dusk",
    tiles: [
      { id: "visual", title: "Visual answers.", line: "Cards, tables and charts instead of a wall of text.", span: 3 },
      { id: "pick", title: "Point at the page.", line: "Pick an element in the browser; it lands in the message.", span: 3 },
      { id: "overview", title: "Session overview.", line: "What changed, what's left and what it cost, at a glance.", span: 2 },
      { id: "improve", title: "Improve prompt.", line: "One tap turns a rough note into a clear ask.", span: 2 },
      { id: "mcp", title: "MCP, skills and prompts.", line: "One place for every tool and saved prompt.", span: 2 },
      { id: "notes", title: "Notes next to the work.", line: "Paste images, link chats, keep the plan close.", span: 6 },
    ],
  },
  {
    id: "phone",
    label: "Phone",
    title: "Your phone is part of the desk",
    sub: "Approve a step from the notification, send files and the clipboard both ways, wake the PC from bed.",
    replaces: "a file-transfer app, a remote desktop app",
    time: "13:05",
    hour: 13.08,
    view: "share",
    prompt: "send this to my phone",
    keywords: ["phone", "android", "share", "send", "clipboard", "file", "wake", "approve", "notification", "mobile"],
    status: "needs",
    tint: "var(--color-tint-rose)",
    wall: "peacock",
    tiles: [
      { id: "approve", title: "Approve from the notification.", line: "The agent waits; you tap Approve over lunch.", span: 2 },
      { id: "share", title: "Share panel.", line: "One tap sends the clipboard to the other device.", span: 2 },
      { id: "files", title: "Files both ways.", line: "Photos to the PC, builds to the phone.", span: 2 },
      { id: "wake", title: "Wake-on-LAN.", line: "Turn the desk PC on from the couch.", span: 2 },
      { id: "pc-notify", title: "PC notifications on the phone.", line: "Replies and questions follow you.", span: 2 },
      { id: "live-update", title: "Live Update chip.", line: "A running agent sits in the status bar.", span: 2 },
    ],
  },
  {
    id: "day",
    label: "Your day",
    title: "Your day, written down for you",
    sub: "Activity shows the hours on the computer and the phone, with short AI notes for each hour.",
    replaces: "a time tracker, a daily notes app",
    time: "17:45",
    hour: 17.75,
    view: "activity",
    prompt: "what did I do today?",
    keywords: ["activity", "day", "time", "today", "hours", "notes", "journal", "ask", "track"],
    status: "done",
    tint: "var(--color-tint-blue)",
    wall: "meadow",
    tiles: [
      { id: "activity-both", title: "Computer and phone.", line: "One timeline for both screens.", span: 4 },
      { id: "hourly", title: "Hourly notes.", line: "A plain summary of each hour, written for you.", span: 2 },
      { id: "ask", title: "Ask your day.", line: "“When did I fix the marquee?” gets an answer.", span: 3 },
      { id: "aside", title: "Aside browser link.", line: "Pages you read show up in the day.", span: 3 },
    ],
  },
  {
    id: "hood",
    label: "Under the hood",
    title: "Under the hood, and made yours",
    sub: "See every process an agent starts and stop it. Then make the window yours with an accent and a wallpaper.",
    replaces: "a task manager, a theme tool",
    time: "21:30",
    hour: 21.5,
    view: "settings",
    prompt: "make it peacock blue",
    keywords: ["process", "cpu", "memory", "debug", "trace", "theme", "accent", "wallpaper", "colour", "color", "look", "hibernate"],
    status: "idle",
    tint: "var(--color-tint-slate)",
    wall: "peacock",
    tiles: [
      { id: "process", title: "Process monitor.", line: "Every process a chat started, with Stop.", span: 3 },
      { id: "tracing", title: "Performance tracing.", line: "Find what slowed the window down.", span: 3 },
      { id: "inspector", title: "Debug inspector.", line: "Read what an agent really sent and got back.", span: 2 },
      { id: "hibernate", title: "Auto-hibernate.", line: "A countdown before the PC sleeps; cancel from the phone.", span: 2 },
      { id: "accent", title: "Accent and live wallpaper.", line: "Glass, colour and wallpaper are yours.", span: 2 },
    ],
  },
];

export const ALL_TILES: readonly (TileEntry & { chapter: ChapterId })[] = CHAPTERS.flatMap((c) =>
  c.tiles.map((t) => ({ ...t, chapter: c.id })),
);

/** Hero guided tour: the sidebar highlight walks these, 3.2s each. */
export const HERO_TOUR_STEPS: ReadonlyArray<{ view: HariView; caption: string }> = [
  { view: "chats", caption: "Four agents working at once" },
  { view: "whiteboard", caption: "An agent sketches the flow" },
  { view: "browser", caption: "Point at the page, it lands in the message" },
  { view: "activity", caption: "Your day, written down" },
  { view: "tasks", caption: "A task starts a session" },
  { view: "share", caption: "Files and clipboard reach your phone" },
];

/** Without / With Hari hero tabs. */
export const COMPARE_TABS = [
  {
    id: "agents",
    label: "Agents",
    word: "agents",
    without: ["Claude tab", "Codex tab", "Grok tab", "Terminal"],
    with: "Four agents in one window",
  },
  {
    id: "whiteboard",
    label: "Whiteboard",
    word: "whiteboard",
    without: ["Drawing app", "Chat tab", "Screenshot tool"],
    with: "The agent draws on your board",
  },
  {
    id: "tasks",
    label: "Tasks",
    word: "tasks",
    without: ["Task app", "Git client", "Chat tab"],
    with: "A task starts a session",
  },
  {
    id: "phone",
    label: "Phone",
    word: "phone",
    without: ["Remote desktop", "File transfer", "Messaging app"],
    with: "Approve and share from your phone",
  },
] as const;

export type CompareTabId = (typeof COMPARE_TABS)[number]["id"];

/** Full-harness hero: one tab per view of the rebuilt app, in the order a day goes. */
export const HARNESS_TABS = [
  { id: "agents", label: "Agents", line: "Start with Claude, carry on with Codex. One thread." },
  { id: "focus", label: "Focus", line: "Four agents side by side, each showing what it's doing." },
  { id: "board", label: "Board", line: "Chats sort themselves into In progress, Needs you and Done." },
  { id: "orchestrator", label: "Orchestrator", line: "One agent splits the work and leads the others." },
  { id: "whiteboard", label: "Whiteboard", line: "Sketch a flow and the agent draws along." },
  { id: "browser", label: "Browser", line: "Pick a button on the page and it lands in your message." },
  { id: "interactive", label: "Terminal", line: "Answers you can click: a terminal, a form, a test run." },
  { id: "monos", label: "Sakhas", line: "Always-on helpers that check things for you every day." },
  { id: "activity", label: "Activity", line: "Your day on your computer and phone, with notes each hour." },
  { id: "phone", label: "Phone", line: "Send a file to your phone, and approve from the notification." },
] as const;

export type HarnessTabId = (typeof HARNESS_TABS)[number]["id"];

/** Small things, every day: list + live preview. Each maps to a fork feature. */
export const TINY_THINGS = [
  { id: "queue", title: "Queue and steer", line: "Send while it works: queue the next message or steer this one." },
  { id: "prompts", title: "Saved prompts with !", line: "Type ! in any composer to pick a saved prompt." },
  { id: "quick", title: "Quick Composer", line: "A global shortcut opens a small glass composer over any app." },
  { id: "second", title: "Second opinion", line: "Ask another agent to check the answer, in its own chat." },
  { id: "bell", title: "One notification bell", line: "Replies, approvals, questions and automation runs." },
  { id: "usage", title: "Usage left, in the footer", line: "Each account shows what's left before you hit a limit." },
  { id: "focus", title: "Focus mode", line: "Up to eight running chats side by side; drag to resize." },
  { id: "images", title: "Images inline", line: "Pictures and videos in every chat, click for full size." },
  { id: "fork", title: "Branch a chat", line: "Fork with the agent's own history, nested under its source." },
  { id: "copy", title: "Copy as Markdown", line: "Tasks and answers copy cleanly into anything." },
  { id: "haze", title: "Wallpaper haze", line: "Soften a busy wallpaper so text stays easy to read." },
  { id: "context", title: "Honest context meter", line: "Uses the agent's own numbers, not a guess." },
] as const;

export type TinyThingId = (typeof TINY_THINGS)[number]["id"];

/** "Works with what you already use" columns. */
export const WORKS_WITH = [
  { id: "agents", title: "Your agents", line: "Thirteen coding agents, with the plans you already pay for." },
  { id: "tools", title: "Your tools", line: "ClickUp, GitHub, MCP servers and the Aside browser." },
  { id: "phone", title: "Your phone", line: "Android: share, clipboard, files and notifications." },
  { id: "pc", title: "Your PC", line: "Windows, Wake-on-LAN and a real process monitor." },
] as const;

/** Whiteboard notes scattered across the page (notes=1). */
/** Real numbers. Keep in step with the repo (HARI_PROVIDERS, LOCAL-FEATURES). */
export const STATS = [
  { id: "agents", value: "13", label: "coding agents in one picker" },
  { id: "additions", value: "470+", label: "additions on top of MonoCode" },
  { id: "price", value: "Free", label: "MIT licence, no seats, no markup" },
  { id: "platforms", value: "2", label: "Windows and Android, one workspace" },
] as const;

/** "Everything in one window": the five features we lead with. One feature, one motion each. */
export const ONE_WINDOW = {
  tag: "One window",
  title: "Everything you open in a day, in one place.",
  sub: "Your agents, a whiteboard, a browser, your day and your phone. Each one is a part of Hari, not another app to switch to.",
  /** Two-tone heading: the title, then the grey answer line. */
  duo: { title: "Everything you open in a day.", line: "In one window, not ten apps." },
  features: [
    {
      id: "agents",
      tag: "Agents",
      tint: "teal",
      title: "Every agent in one chat.",
      line: "Start with Claude, carry on with Codex. The whole thread comes with you.",
      /** Round 3 cards: the line short enough for a two-line caption. */
      short: "Start with Claude, carry on with Codex.",
      bullets: ["13 agents in one menu", "Switch mid-chat and keep the whole thread", "Uses the plans you already pay for"],
      wall: "moon-lake",
    },
    {
      id: "whiteboard",
      tag: "Whiteboard",
      tint: "amber",
      title: "Sketch it, and the agent draws along.",
      line: "Ask for a flow and watch the boxes, arrows and notes appear.",
      /** Round 3 cards: the line short enough for a two-line caption. */
      short: "Ask for a flow and watch it appear.",
      bullets: ["The agent draws boxes, arrows and notes", "Hand-drawn, like a real whiteboard", "Export when you're done"],
      wall: "rain",
    },
    {
      id: "browser",
      tag: "Browser",
      tint: "blue",
      title: "Your dev servers, one click away.",
      line: "Open what's running, point at a button, and it lands in the chat.",
      /** Round 3 cards: the line short enough for a two-line caption. */
      short: "Point at a button; it lands in the chat.",
      bullets: ["Every running localhost, listed for you", "Point at an element to send it to the agent", "Links from the chat open right here"],
      wall: "dusk-swing",
    },
    {
      id: "activity",
      tag: "Activity",
      tint: "purple",
      title: "Your day, written down for you.",
      line: "See what you and your agents did, hour by hour, with a short note for each.",
      /** Round 3 cards: the line short enough for a two-line caption. */
      short: "What you and your agents did, hour by hour.",
      bullets: ["You and your agents, hour by hour", "A short note written for every hour", "Computer and phone on one timeline"],
      wall: "misty-dawn",
    },
    {
      id: "phone",
      tag: "Phone",
      tint: "coral",
      title: "Your computer, in your pocket.",
      line: "Send text, links and files both ways, and approve agents from a notification.",
      /** Round 3 cards: the line short enough for a two-line caption. */
      short: "Files both ways, approvals in a notification.",
      bullets: ["Text, links and files, both ways", "Approve an agent from the notification", "Copy your computer's clipboard in one tap"],
      wall: "sunset",
    },
  ],
} as const;

/** Sheet section 1, "Run many agents at once". */
export const MANY_AGENTS = {
  tag: "Many agents",
  title: "Run five agents at once. Keep up with all of them.",
  sub: "See every running chat on one screen, follow each one on a board, and let one agent lead the others.",
  duo: { title: "Run five agents at once.", line: "Keep up with all of them." },
  features: [
    {
      id: "focus",
      tag: "Focus mode",
      tint: "teal",
      title: "Every running chat, side by side.",
      line: "Up to eight chats from all your projects on one screen, each showing what it's doing.",
      /** Round 3 cards: the line short enough for a two-line caption. */
      short: "Up to eight chats on one screen.",
      bullets: ["Up to 8 chats from every project", "Each shows working, needs you or done", "Drag the chats into the order you want"],
      wall: "misty-dawn",
    },
    {
      id: "board",
      tag: "Session board",
      tint: "amber",
      title: "A board that sorts your chats for you.",
      line: "Chats move from In progress to Needs attention to Done on their own, with the reason shown.",
      /** Round 3 cards: the line short enough for a two-line caption. */
      short: "Chats move columns on their own.",
      bullets: ["Draft, In progress, Needs attention, Done", "A tag says why: a question, a permission, a limit", "Write drafts now and start them later"],
      wall: "sunset",
    },
    {
      id: "orchestrator",
      tag: "Orchestrator",
      tint: "blue",
      title: "One lead agent, four helpers.",
      line: "Give a big job to a lead agent. It splits the work and runs up to four agents at once.",
      /** Round 3 cards: the line short enough for a two-line caption. */
      short: "It splits a big job across four agents.",
      bullets: ["Splits one job into tasks that run together", "Helpers grouped under the lead", "A live summary of every task"],
      wall: "moon-lake",
    },
    {
      id: "monos",
      tag: "Sakhas",
      tint: "purple",
      title: "Agents that remember you, and show up on time.",
      line: "A Sakha keeps its own memory and runs habits on a schedule, like a morning news scan.",
      /** Round 3 cards: the line short enough for a two-line caption. */
      short: "Memory, plus habits on a schedule.",
      bullets: ["Its own personality and memory", "Habits that run on a schedule", "Reports back when it's done"],
      wall: "rain",
    },
    {
      id: "interactive",
      tag: "Interactive Claude",
      tint: "coral",
      title: "The real Claude Code, in a calm chat.",
      line: "Hari runs Claude Code's own terminal underneath, so your commands and skills work as usual.",
      /** Round 3 cards: the line short enough for a two-line caption. */
      short: "Your commands and skills work as usual.",
      bullets: ["Claude Code's own terminal underneath", "Messages queue while it works", "Images, PDFs and skills just work"],
      wall: "dusk-swing",
    },
  ],
} as const;

/** Sheet section 2, "Never lose the thread". Temporary: shown with the Sections = With new variant. */
export const NEVER_LOSE_THREAD = {
  tag: "Never lose the thread",
  title: "Leave for an hour. Pick up in a second.",
  sub: "Every chat keeps a summary of where it left off, works down its own list, and takes your next message while it's still busy.",
  duo: { title: "Leave for an hour.", line: "Pick up in a second." },
  family: "chat",
  features: [
    {
      id: "overview",
      tag: "Session overview",
      tint: "teal",
      title: "Where it left off, in one line.",
      line: "Each chat keeps its own summary: where it left off, what happened, the decisions and the files it changed.",
      short: "Plus the decisions and files it changed.",
      bullets: [],
      wall: "moon-lake",
    },
    {
      id: "tasks",
      tag: "Tasks mode",
      tint: "amber",
      title: "It makes a list and works through it.",
      line: "The agent writes a to-do list, then goes through it one item after another. Press Go on to keep it moving.",
      short: "Press Go on to keep it moving.",
      bullets: [],
      wall: "sunset",
    },
    {
      id: "improve",
      tag: "Improve prompt",
      tint: "purple",
      title: "Type it rough. Send it clear.",
      line: "One click turns a rough draft, even in Hinglish, into a clear, complete prompt, right in the box.",
      short: "One click, even from Hinglish.",
      bullets: [],
      wall: "misty-dawn",
    },
    {
      id: "queue",
      tag: "Queue and steer",
      tint: "blue",
      title: "Don't wait for it to finish.",
      line: "Queue your next messages while it works, or steer it right now. The queue survives a restart.",
      short: "Queue the next message, or steer now.",
      bullets: [],
      wall: "rain",
    },
    {
      id: "visual",
      tag: "Visual answers",
      tint: "coral",
      title: "Answers you can read at a glance.",
      line: "Agents answer with charts, tables and cards in the chat, not a wall of text.",
      short: "Charts, tables and cards in the chat.",
      bullets: [],
      wall: "dusk-swing",
    },
  ],
} as const;

/** Sheet section 5, "See the cost". Temporary: shown with the Sections = With new variant. */
export const SEE_THE_COST = {
  tag: "See the cost",
  title: "Know what's left. Know what's running.",
  sub: "Limits and resets for every account, how full each chat is, and what every agent, terminal and page costs your computer.",
  duo: { title: "Know what's left.", line: "Know what's running." },
  family: "system",
  features: [
    {
      id: "usage",
      tag: "Usage",
      tint: "teal",
      title: "Every limit, every reset.",
      line: "What's left on each provider and each account, and when it resets, on one page.",
      short: "For every account, on every agent.",
      bullets: [],
      wall: "moon-lake",
    },
    {
      id: "accounts",
      tag: "Accounts",
      tint: "rose",
      title: "Hit a limit? Switch accounts and keep the chat.",
      line: "Add more than one account per provider. When one runs out, the same chat carries on with another.",
      short: "Several accounts per agent, one click apart.",
      bullets: [],
      wall: "rain",
    },
    {
      id: "context",
      tag: "Context meter",
      tint: "blue",
      title: "See how full the chat is.",
      line: "How much of the model's memory the chat uses, what fills it, and a Compact button when it's nearly full.",
      short: "And what fills it. Compact in one click.",
      bullets: [],
      wall: "misty-dawn",
    },
    {
      id: "process",
      tag: "Processes",
      tint: "amber",
      title: "Find what's slowing you down. Stop it.",
      line: "CPU, memory and GPU for every agent, tool, terminal and browser page, each with a Stop button.",
      short: "CPU and memory for every agent and terminal.",
      bullets: [],
      wall: "dusk-swing",
    },
    {
      id: "debug",
      tag: "Debug inspector",
      tint: "slate",
      title: "When something's slow, see exactly where.",
      line: "A recorded trace of every turn, and the raw details each provider sends, side by side.",
      short: "A trace of every turn.",
      bullets: [],
      wall: "sunset",
    },
  ],
} as const;

/** Sheet sections 3, 6 and 7 in one tabbed section. Temporary: shown with Sections = With new. */
export const REST_OF_DESK = {
  tag: "And the rest",
  title: "Everything else you'd expect, done properly.",
  sub: "Ship the code, make it look like yours, and the dozens of small things that make a workday smooth.",
  duo: { title: "Everything else you'd expect.", line: "Done properly." },
  tabs: [
    {
      id: "ship-the-code",
      label: "Ship the code",
      family: "code",
      features: [
        {
          id: "git",
          tint: "amber",
          title: "Review, commit, undo.",
          line: "Diffs, commits, history and a worktree per task, plus undo for every turn.",
          short: "Diffs, commits, undo for every turn.",
        },
        {
          id: "plan",
          tint: "blue",
          title: "Plan with one model. Build with another.",
          line: "Plan mode writes the steps first. Build them with any agent you like.",
          short: "Plan first, build with any agent.",
        },
        {
          id: "issues",
          tint: "teal",
          title: "Start from your issues.",
          line: "Issues from GitHub, GitLab, Linear, Jira, Azure DevOps and ClickUp, one click from a session.",
          short: "Your issues, one click from a session.",
        },
        {
          id: "mcp",
          tint: "purple",
          title: "One place for MCP servers and skills.",
          line: "Add, test and turn on servers and skills for every agent at once.",
          short: "Servers and skills for every agent.",
        },
        {
          id: "editor",
          tint: "slate",
          title: "An editor and a terminal, right there.",
          line: "A built-in editor, previews, and a terminal for each project, beside the chat.",
          short: "Editor, previews and terminals.",
        },
      ],
    },
    {
      id: "make-it-yours",
      label: "Make it yours",
      family: "look",
      features: [
        {
          id: "wallpaper",
          tint: "rose",
          title: "Live wallpapers, real glass.",
          line: "Video or slideshow wallpapers, effects, glass and blur, set to taste.",
          short: "Video wallpapers, glass and blur.",
        },
        {
          id: "theme",
          tint: "teal",
          title: "Your colour, your font.",
          line: "Pick an accent colour, a font and a text size, and the whole app follows.",
          short: "Accent, font and size, everywhere.",
        },
        {
          id: "look",
          tint: "purple",
          title: "Small touches to try.",
          line: "A spotlight while you write, a cursor light, grain and coloured prompt ticks.",
          short: "Spotlight, cursor light, grain.",
        },
        {
          id: "windows",
          tint: "blue",
          title: "A real Windows app.",
          line: "Tray, notifications and crash recovery, with no console windows flashing up.",
          short: "Tray, toasts, no console flashes.",
        },
        {
          id: "zen",
          tint: "teal",
          title: "Split it up, or calm it down.",
          line: "Split panes and tabs when you need them, one quiet chat in Zen when you don't.",
          short: "Split panes, tabs, or one quiet chat.",
        },
      ],
    },
    { id: "everything-else", label: "Everything else", family: null, features: [] },
  ],
  /** Sheet section 7, "Also included". */
  extras: [
    { title: "Projects and chats", line: "A sidebar that groups chats by project, with logos." },
    { title: "Chats without a project", line: "Ask a quick question without picking a folder." },
    { title: "Model picker", line: "Every model from every provider in one list." },
    { title: "Quick composer", line: "A small window to start a chat from anywhere." },
    { title: "Notes", line: "Notes beside your chats, kept with the project." },
    { title: "Link previews", line: "Links in a chat open as cards you can read." },
    { title: "Agent activity", line: "The full transcript of what an agent did, step by step." },
    { title: "Settings and search", line: "Search every setting, and set your own shortcuts." },
    { title: "Updates", line: "A real installer, and updates that install themselves." },
  ],
} as const;

export const HERO = {
  title: "Agents, tasks, browser, phone. One window.",
  /** Temporary: headline options for the variant panel. */
  titles: {
    agents: "All your agents. All your work. One window.",
    list: "Agents, tasks, browser, phone. One window.",
    allin: "Agents, tasks, browser, phone. All in one window.",
  },
  sub: "A free workspace for Claude Code, Codex, Gemini and 10 more providers, with your tasks, notes, browser, whiteboard, activity and phone, together on Windows and Android.",
  night: "It's late. Your Sakhas are still on.",
} as const;

/** Plain-language FAQ (replaces the old one). */
export const LANDING_FAQS = [
  {
    id: "free",
    question: "Is Hari really free?",
    answer:
      "Yes. Hari is MIT open source. It never sells tokens or routes your prompts through its own servers. You use the coding agents and plans you already have, and they run on your computer.",
  },
  {
    id: "agents",
    question: "Which agents does it work with?",
    answer:
      "Thirteen today, including Claude Code, Codex, Cursor, Grok, OpenCode, Antigravity, Cline and Devin. Install the ones you use; Hari finds them and puts them in one picker.",
  },
  {
    id: "platforms",
    question: "Which platforms can I install?",
    answer:
      "Each release has a Windows installer that updates itself and an Android app. Hari is built around Windows and Android; macOS and Linux users can build from source on GitHub.",
  },
  {
    id: "phone",
    question: "How does the phone reach my PC?",
    answer:
      "You pair the phone with the PC once. They talk over an encrypted link, with no cloud relay in between. Risky actions such as restart, shutdown or stopping a process ask you first and expire after a minute.",
  },
  {
    id: "privacy",
    question: "Where do my chats and notes live?",
    answer:
      "On your computer. Chats, tasks and notes are in a local database, whiteboards are local files, and tokens such as ClickUp's are in the Windows credential store. Settings → Storage shows what's kept and lets you clear it.",
  },
  {
    id: "monocode",
    question: "How is it related to MonoCode?",
    answer:
      "Hari is a fork of MonoCode, the open-source agent harness. It adds Windows support, the Android app and more than 470 features of its own, and keeps taking MonoCode's updates.",
  },
] as const;

/* ------------------------------------------------------------------ story */

export interface StoryBeat {
  period: string;
  title: string;
  summary: string;
  milestone: string;
}

export const STORY_BEATS: readonly StoryBeat[] = [
  {
    period: "Late August 2026",
    title: "A fork, because MonoCode was Mac-only",
    summary:
      "MonoCode didn't run on Windows at all. We forked it and made Windows a real home: terminals that don't flash, processes that close cleanly, and the glass look on Windows 11.",
    milestone: "First Windows installer",
  },
  {
    period: "September to October 2026",
    title: "From a chat app to a place to work",
    summary:
      "Daily use showed what was missing: messages that wait in a queue, a task manager, Focus mode with up to 8 agents side by side, a debug inspector and faster terminals.",
    milestone: "Tasks, Sessions and Focus mode",
  },
  {
    period: "October to November 2026",
    title: "Six apps folded into one window",
    summary:
      "Instead of switching between apps, Hari took them in: a whiteboard agents can draw on, a browser beside the chat, Activity for your day, Improve prompt and ClickUp tasks.",
    milestone: "Whiteboard, Browser and Activity",
  },
  {
    period: "November 2026",
    title: "Hari, on your PC and your phone",
    summary:
      "The phone app was rebuilt as Hari: approve agents from a notification, share files both ways, wake your PC, and see what it's doing from anywhere.",
    milestone: "Windows and Android releases",
  },
];

/** Sheet section: Hari on your phone. Captions stay two lines (title, then a short line). */
export const ON_YOUR_PHONE = {
  tag: "On your phone",
  title: "Your computer, in your pocket.",
  sub: "Share files and links both ways, control the PC, see what's running and check on your agents, from Android.",
  duo: { title: "Your computer, in your pocket.", line: "Hari's Android app, paired with your PC." },
  cards: [
    { id: "share", title: "Share both ways.", line: "Links, text and files, like a chat." },
    { id: "computer", title: "Control the PC.", line: "Monitor, sound, sleep and media." },
    { id: "apps", title: "See what's running.", line: "Open apps, with Close or End." },
    { id: "recent", title: "Check on your agents.", line: "Running, done and the rest, grouped." },
    { id: "tiles", title: "From quick settings.", line: "Wake the PC or send to it." },
  ],
} as const;
