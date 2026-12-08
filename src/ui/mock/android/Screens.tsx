import {
  Bell,
  Bluetooth,
  Bookmark,
  CameraOff,
  ChevronDown,
  ChevronRight,
  ChevronsUpDown,
  ClipboardCheck,
  ClipboardPaste,
  Copy,
  ExternalLink,
  Eye,
  FileText,
  Flashlight,
  HardDrive,
  Headphones,
  Image as ImageIcon,
  Leaf,
  Mic,
  Monitor,
  Moon,
  MoonStar,
  NotebookText,
  Paperclip,
  Pin,
  Play,
  Power,
  RotateCw,
  ScanLine,
  Search,
  Send,
  Settings,
  SkipBack,
  SkipForward,
  Sparkles,
  Sun,
  Video,
  Volume2,
  Wifi,
  Zap,
  CircleCheck,
  Clock,
  Feather,
  FlaskConical,
  LoaderCircle,
  Rocket,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../../cn";
import { ProviderMark } from "../../primitives/ProviderMark";
import { WALL_CLASS } from "../../primitives/Stage";
import { hxIn, hxKey, type HxMarks } from "../harness/parts";
import { PhoneShell } from "./PhoneShell";

/* Every screen uses demo data only: no real names, links, numbers or files. */

/* ---------- Shared pieces ---------- */

function Segmented({ items, active, className }: { items: readonly ReactNode[]; active: number; className?: string }): ReactNode {
  return (
    <div className={cn("flex items-center gap-1 rounded-full bg-ph-card p-1 text-[15px]", className)}>
      {items.map((item, i) => (
        <span key={i} className={cn("flex items-center gap-1.5 rounded-full px-3.5 py-1.5 [&_svg]:size-[14px]", i === active ? "bg-ph-raise-2 text-ph-ink" : "text-ph-ink-2")}>
          {item}
        </span>
      ))}
    </div>
  );
}

function Stamp({ time, side }: { time: string; side: "in" | "out" }): ReactNode {
  return (
    <div className={cn("mt-1.5 flex items-center gap-4 px-2 text-[13px] text-ph-ink-3 [&_svg]:size-[15px]", side === "out" ? "justify-end" : "flex-row-reverse justify-end")}>
      <span>{time}</span>
      <Copy />
      <Bookmark />
    </div>
  );
}

function Bubble({ side, children, marks, className }: { side: "in" | "out"; children: ReactNode; marks?: HxMarks; className?: string }): ReactNode {
  return (
    <div
      {...marks}
      className={cn(
        "w-fit max-w-[78%] rounded-[20px] px-3.5 py-2.5 text-[15.5px] leading-[1.45] ring-1 ring-ph-stroke",
        side === "out" ? "ml-auto bg-ph-raise-2" : "bg-ph-card",
        className,
      )}
    >
      {children}
    </div>
  );
}

/* ---------- Share ---------- */

/** A notification banner that drops in, is approved, and leaves (the `peek` motion). */
export function PhApproval({ at = 300 }: { at?: number }): ReactNode {
  return (
    <div {...hxIn("peek", at)} {...hxKey(true)} className="absolute inset-x-2.5 top-[40px] z-10 rounded-[24px] bg-ph-base/95 p-3.5 shadow-float ring-1 ring-ph-stroke">
      <div className="flex items-center gap-2 text-[13px] text-ph-ink-2">
        <ProviderMark id="claude" name="Claude" size={14} /> Hari · now
      </div>
      <div className="mt-1.5 text-[15.5px] font-medium">Claude needs you</div>
      <div className="text-[15px] text-ph-ink-2">
        Run <span className="font-code text-[13.5px]">npm test</span> in landing?
      </div>
      <div className="mt-3 flex gap-2 text-[15px]">
        <span {...hxIn("press", at + 1300)} className="flex-1 rounded-full bg-ph-accent py-2 text-center font-medium text-ph-on-accent">
          Approve
        </span>
        <span className="flex-1 rounded-full bg-ph-raise-2 py-2 text-center">Deny</span>
      </div>
    </div>
  );
}

interface PhShareProps {
  /** The approval banner over the list (the hero's phone). */
  approval?: boolean;
  /** A file arriving from the computer at the end of the list, `fresh` ms after the tile is seen. */
  fresh?: number;
}

/** Share: links, text and files between the phone and the computer, like a chat. */
export function PhShare({ approval = false, fresh }: PhShareProps): ReactNode {
  return (
    <PhoneShell tab="share" overlay={approval ? <PhApproval /> : undefined}>
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between px-5 pt-3">
          <Segmented items={["All", <><Bookmark /> Saved</>]} active={0} />
          <span className="flex items-center gap-3 text-[14px] tabular-nums text-ph-ink-2">
            42/250 · 18 MB <Search className="size-[18px] text-ph-ink" />
          </span>
        </div>
        <div className="mx-4 mt-3 flex items-center gap-3 rounded-full bg-ph-card px-4 py-2.5 text-[15px] ring-1 ring-ph-stroke">
          <Pin className="size-[16px] text-ph-accent" />
          <span className="truncate">Release checklist.pdf</span>
        </div>

        <div className="flex min-h-0 flex-1 flex-col justify-end gap-3 overflow-hidden px-4 pb-3">
          <div {...hxIn("rise", 200)}>
            <div className="ml-auto w-[86%] rounded-[22px] bg-ph-raise-2 p-3 ring-1 ring-ph-stroke">
              <div className="flex items-center gap-2 px-1 text-[15px] text-ph-accent">
                <ExternalLink className="size-[14px]" /> hari.nakulsrivastava.com
              </div>
              <div className="mt-2 flex overflow-hidden rounded-[16px] bg-ph-card ring-1 ring-ph-stroke">
                <div className="min-w-0 flex-1 p-3">
                  <div className="text-[13px] text-ph-ink-2">hari.nakulsrivastava.com</div>
                  <div className="mt-1 text-[15px] font-medium leading-snug">Everything you work with, in one window</div>
                  <div className="mt-1 line-clamp-2 text-[13px] leading-snug text-ph-ink-2">Every AI agent, your tasks, browser and phone, together.</div>
                </div>
                <div className={cn("grid w-[92px] shrink-0 place-items-center text-[16.5px] font-semibold text-white", WALL_CLASS.dusk)}>Hari</div>
              </div>
            </div>
            <Stamp time="Sat · 1:45 pm" side="out" />
          </div>

          <div {...hxIn("rise", 320)}>
            <Bubble side="in" className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-[12px] bg-ph-raise-2 text-ph-accent [&_svg]:size-[18px]">
                <FileText />
              </span>
              <span>
                <span className="block">design-spec.pdf</span>
                <span className="block text-[13px] text-ph-ink-2">2.4 MB · from your computer</span>
              </span>
            </Bubble>
            <Stamp time="Sat · 3:09 pm" side="in" />
          </div>

          <div {...hxIn("rise", 440)}>
            <Bubble side="out">Ask Claude to add dark mode to the settings page</Bubble>
            <Stamp time="Yesterday · 11:36 pm" side="out" />
          </div>

          <div {...hxIn("rise", 560)} {...(approval ? {} : hxKey(true))}>
            <Bubble side="out">Book the team lunch for Friday</Bubble>
            <Stamp time="Today · 9:12 am" side="out" />
          </div>

          {fresh !== undefined ? (
            <div {...hxIn("rise", fresh)}>
              <Bubble side="in" className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-[12px] bg-ph-raise-2 text-ph-accent [&_svg]:size-[18px]">
                  <ImageIcon />
                </span>
                <span>
                  <span className="block">screenshot.png</span>
                  <span className="block text-[13px] text-ph-ink-2">1.1 MB · just now</span>
                </span>
              </Bubble>
            </div>
          ) : null}
        </div>

        <div className="mx-3 mb-3 flex items-center gap-2 rounded-full bg-ph-card p-1.5 ring-1 ring-ph-stroke">
          <span className="grid size-10 place-items-center rounded-full bg-ph-raise text-ph-accent [&_svg]:size-[18px]">
            <Paperclip />
          </span>
          <span className="flex-1 text-[15.5px] text-ph-ink-3">Text or a link for your computer</span>
          <span className="grid size-10 place-items-center rounded-full bg-ph-raise text-ph-accent [&_svg]:size-[18px]">
            <ClipboardPaste />
          </span>
        </div>
      </div>
    </PhoneShell>
  );
}

/* ---------- Computer ---------- */

const CONTROLS: ReadonlyArray<{ icon: ReactNode; label: string; state: string; on?: boolean }> = [
  { icon: <Monitor />, label: "Monitor", state: "On", on: true },
  { icon: <Moon />, label: "Hibernate", state: "Asks first" },
  { icon: <ImageIcon />, label: "Screenshot", state: "To Share" },
  { icon: <Leaf />, label: "Minimal", state: "Off" },
  { icon: <RotateCw />, label: "Restart", state: "Asks first" },
  { icon: <Power />, label: "Shut down", state: "Asks first" },
  { icon: <Mic />, label: "Microphone", state: "On", on: true },
  { icon: <Volume2 />, label: "Sound", state: "On", on: true },
  { icon: <CameraOff />, label: "Camera", state: "Blocked" },
  { icon: <Bluetooth />, label: "Bluetooth", state: "Off" },
  { icon: <MoonStar />, label: "Auto-hibernate", state: "Off" },
  { icon: <HardDrive />, label: "Files", state: "Browse" },
];

function Level({ icon, label, value, at }: { icon: ReactNode; label: string; value: number; at: number }): ReactNode {
  return (
    <div className="relative flex h-[56px] items-center gap-3 overflow-hidden rounded-[22px] bg-ph-card px-4 text-[16px] ring-1 ring-ph-stroke [&_svg]:size-[20px]">
      <span {...hxIn("fill", at, { width: `${value}%` })} aria-hidden className="absolute inset-y-0 left-0 bg-ph-accent-soft" />
      <span className="relative flex flex-1 items-center gap-3">
        {icon}
        {label}
      </span>
      <span className="relative font-medium tabular-nums">{value}%</span>
    </div>
  );
}

/** Computer: the PC's controls, sound and media, from the phone. */
export function PhComputer(): ReactNode {
  return (
    <PhoneShell tab="computer">
      <div className="flex flex-col gap-2 px-4 pt-3">
        <div className="grid grid-cols-3 gap-2">
          {CONTROLS.map((c, i) => (
            <div
              key={c.label}
              {...(i === 0 ? { ...hxIn("press", 700), ...hxKey(true) } : {})}
              className={cn(
                "flex h-[82px] flex-col items-center justify-center gap-0.5 rounded-[24px] text-center [&_svg]:mb-1 [&_svg]:size-[20px] [&_svg]:stroke-[1.75]",
                c.on ? "bg-ph-accent text-ph-on-accent" : "bg-ph-card ring-1 ring-ph-stroke [&_svg]:text-ph-accent",
              )}
            >
              {c.icon}
              <span className="text-[15px] font-medium leading-tight">{c.label}</span>
              <span className={cn("text-[13.5px] leading-tight", c.on ? "text-ph-on-accent/70" : "text-ph-ink-2")}>{c.state}</span>
            </div>
          ))}
        </div>
        <Level icon={<Volume2 />} label="Volume" value={72} at={300} />
        <Level icon={<Sun />} label="Brightness" value={90} at={450} />
        <div className="flex h-[52px] items-center gap-3 rounded-[22px] bg-ph-card px-4 text-[15.5px] ring-1 ring-ph-stroke">
          <Headphones className="size-[20px]" />
          Output
          <span className="flex-1 truncate text-ph-ink-2">Speakers (Realtek Audio)</span>
          <ChevronsUpDown className="size-[16px] text-ph-ink-2" />
        </div>
        <div className="flex h-[72px] items-center gap-3 rounded-[22px] bg-ph-card pl-4 pr-3 ring-1 ring-ph-stroke">
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[15.5px] font-medium">Deep focus mix</span>
            <span className="block text-[13.5px] text-ph-ink-2">Lo-fi radio · Aside</span>
          </span>
          <span className="grid size-10 place-items-center rounded-full bg-ph-base/80 [&_svg]:size-[17px]">
            <SkipBack />
          </span>
          <span className="grid size-11 place-items-center rounded-full bg-ph-accent text-ph-on-accent [&_svg]:size-[18px]">
            <Play />
          </span>
          <span className="grid size-10 place-items-center rounded-full bg-ph-base/80 [&_svg]:size-[17px]">
            <SkipForward />
          </span>
        </div>
        <div className="flex justify-between px-1 pt-2 text-[15px] text-ph-ink-2">
          <span className="text-[16.5px] text-ph-ink">Stats</span>
          <span>Up 2 d 4 h</span>
        </div>
      </div>
    </PhoneShell>
  );
}

/* ---------- Running apps ---------- */

const DRIVES: ReadonlyArray<{ name: string; used: number; free: string }> = [
  { name: "Drive C:", used: 71, free: "68 GB free of 237 GB" },
  { name: "Drive D:", used: 38, free: "290 GB free of 465 GB" },
  { name: "Drive E:", used: 54, free: "92 GB free of 200 GB" },
];

const APPS: ReadonlyArray<{ title: string; meta: string }> = [
  { title: "landing — Hari", meta: "Hari.exe · 8% CPU · 1.2 GB" },
  { title: "Design review — Figma", meta: "Figma.exe · 6% CPU · 890 MB" },
  { title: "Deep focus mix — Aside", meta: "Aside.exe · 3% CPU · 640 MB" },
  { title: "Downloads — File Explorer", meta: "explorer.exe · 0% CPU · 210 MB" },
  { title: "Terminal", meta: "WindowsTerminal.exe · 0% CPU · 160 MB" },
];

/** Running apps: drives and every open window, with Minimize, Maximize, Close and End. */
export function PhApps(): ReactNode {
  return (
    <PhoneShell tab="computer">
      <div className="flex flex-col gap-3 px-4 pt-3">
        <div className="flex flex-col gap-3 rounded-[24px] bg-ph-card p-4 ring-1 ring-ph-stroke">
          {DRIVES.map((d, i) => (
            <div key={d.name} className="text-[15px]">
              <div className="flex justify-between text-ph-ink-2">
                {d.name}
                <span className="text-[16.5px] font-medium tabular-nums text-ph-ink">{d.used}%</span>
              </div>
              <div className="mt-2 h-[6px] overflow-hidden rounded-full bg-ph-raise">
                <div {...hxIn("fill", 200 + i * 120, { width: `${d.used}%` })} className="h-full rounded-full bg-ph-accent" />
              </div>
              <div className="mt-1.5 text-[13.5px] text-ph-ink-2">{d.free}</div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pl-1">
          <span className="flex items-center gap-2 text-[16.5px] text-ph-ink-2">
            <ChevronDown className="size-[16px]" /> Running apps
            <span className="rounded-full bg-ph-raise-2 px-2 text-[13.5px] text-ph-ink">5</span>
          </span>
          <Segmented items={["CPU", "RAM", "Name"]} active={0} />
        </div>

        <ul className="overflow-hidden rounded-[24px] bg-ph-card ring-1 ring-ph-stroke">
          {APPS.map((a, i) => (
            <li key={a.title} className="border-b border-ph-stroke px-4 py-3 last:border-b-0" {...(i === 1 ? hxKey(true) : {})}>
              <div className="truncate text-[16px]">{a.title}</div>
              <div className="text-[14px] text-ph-ink-2">{a.meta}</div>
              {i === 1 ? (
                <div {...hxIn("rise", 600)} className="mt-2.5 flex gap-2 text-[15px] font-medium">
                  <span className="rounded-full bg-ph-accent-soft px-3.5 py-1.5 text-ph-accent">Minimize</span>
                  <span className="rounded-full bg-ph-accent-soft px-3.5 py-1.5 text-ph-accent">Maximize</span>
                  <span className="rounded-full bg-ph-accent-soft px-3.5 py-1.5 text-ph-accent">Close</span>
                  <span className="rounded-full bg-danger/20 px-3.5 py-1.5 text-danger">End</span>
                </div>
              ) : null}
            </li>
          ))}
        </ul>
        <span className="flex items-center gap-2 pl-1 text-[16.5px] text-ph-ink-2">
          <ChevronRight className="size-[16px]" /> Apps
          <span className="rounded-full bg-ph-raise-2 px-2 text-[13.5px] text-ph-ink">9</span>
        </span>
      </div>
    </PhoneShell>
  );
}

/* ---------- Recent ---------- */

type Project = "landing" | "api" | "web-app";

/** Each project's own logo, as the app shows it next to a session. */
const PROJECT_ICON: Record<Project, ReactNode> = {
  landing: <Feather className="text-tint-amber" />,
  api: <FlaskConical className="text-tint-teal" />,
  "web-app": <Rocket className="text-tint-purple" />,
};

interface RecentRow {
  project: Project;
  title: string;
  model: string;
  account: string;
  time: string;
  unread?: boolean;
}

/** Recent's three groups, as in the app: running first, then done (unread), then the rest. */
const RECENT: ReadonlyArray<{ id: string; label: string; icon: ReactNode; rows: readonly RecentRow[] }> = [
  {
    id: "running",
    label: "Running",
    icon: <LoaderCircle className="animate-spin text-ph-accent [animation-duration:2.4s]" />,
    rows: [
      { project: "landing", title: "Landing page hero and pricing", model: "Opus 5.5", account: "work", time: "1m" },
      { project: "api", title: "Migrate to Postgres 17", model: "GPT-6", account: "personal · Pro", time: "1m" },
      { project: "web-app", title: "Dark mode for settings", model: "Sonnet 5.5", account: "work", time: "3h", unread: true },
    ],
  },
  {
    id: "done",
    label: "Done",
    icon: <CircleCheck className="text-tint-green" />,
    rows: [
      { project: "landing", title: "Onboarding copy pass", model: "Opus 5.5", account: "studio", time: "3h", unread: true },
      { project: "web-app", title: "Review the login redirect fix", model: "Sonnet 5.5", account: "work", time: "3h" },
    ],
  },
  {
    id: "others",
    label: "Others",
    icon: <Clock />,
    rows: [
      { project: "api", title: "Export spec, 6 sections", model: "GPT-6", account: "personal · Pro", time: "4h", unread: true },
      { project: "web-app", title: "Weekly plan screen", model: "Grok 5", account: "work", time: "5h" },
      { project: "landing", title: "Pricing table copy", model: "Opus 5.5", account: "studio", time: "14h" },
    ],
  },
];

const MORE: ReadonlyArray<{ icon: ReactNode; label: string }> = [
  { icon: <Sparkles />, label: "Sakhas" },
  { icon: <ClipboardCheck />, label: "Tasks" },
  { icon: <NotebookText />, label: "Notes" },
  { icon: <Bell />, label: "Notifications" },
  { icon: <Settings />, label: "Settings" },
];

/** The More menu: a glass drop-up over the screen, above the More tab. */
export function PhMoreMenu({ at = 500 }: { at?: number }): ReactNode {
  return (
    <ul {...hxIn("pop", at)} {...hxKey(true)} className="absolute bottom-[100px] right-2.5 z-10 w-[210px] origin-bottom-right overflow-hidden rounded-[24px] bg-ph-base/95 py-1 shadow-float ring-1 ring-ph-stroke">
      {MORE.map((m) => (
        <li key={m.label} className="flex items-center gap-4 border-b border-ph-stroke px-5 py-3.5 text-[16.5px] last:border-b-0 [&_svg]:size-[19px] [&_svg]:stroke-[1.75]">
          {m.icon}
          {m.label}
        </li>
      ))}
    </ul>
  );
}

/** Recent: sessions grouped into Running, Done and Others, each with its project logo, model and account. */
export function PhRecent({ more = false }: { more?: boolean }): ReactNode {
  let n = 0;
  return (
    <PhoneShell tab={more ? "more" : "recent"} overlay={more ? <PhMoreMenu /> : undefined}>
      <div className="px-3 pt-3">
        <div className="overflow-hidden rounded-[26px] bg-ph-card px-1 pb-1 ring-1 ring-ph-stroke">
          {RECENT.map((g) => (
            <section key={g.id}>
              <h3 {...hxIn("rise", 120 + n++ * 60)} className="flex items-center gap-3 px-4 pb-1.5 pt-4 text-[13.5px] font-medium uppercase tracking-[0.06em] text-ph-ink-2 [&>svg]:size-[17px]">
                {g.icon}
                <span className="flex-1">{g.label}</span>
                <span className="text-[14px] tabular-nums">{g.rows.length}</span>
                <ChevronDown className="!size-[15px]" />
              </h3>
              <ul>
                {g.rows.map((r, i) => (
                  <li
                    key={r.title}
                    {...hxIn("rise", 120 + n++ * 60)}
                    {...(g.id === "done" && i === 0 && !more ? hxKey(true) : {})}
                    className="flex items-center gap-3 pl-3 [&:last-child>div]:border-b-0"
                  >
                    <span className="grid size-8 shrink-0 place-items-center [&_svg]:size-[21px] [&_svg]:stroke-[1.75]">{PROJECT_ICON[r.project]}</span>
                    <div className="flex min-w-0 flex-1 items-center gap-3 border-b border-ph-stroke py-2.5 pr-3">
                      <span className="min-w-0 flex-1">
                        <span className={cn("block truncate text-[16px]", r.unread && "text-ph-accent")}>{r.title}</span>
                        <span className="block truncate text-[14px] text-ph-ink-2">
                          {r.project} · {r.model} · {r.account}
                        </span>
                      </span>
                      <span className="shrink-0 text-[14px] tabular-nums text-ph-ink-2">{r.time}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </PhoneShell>
  );
}

/* ---------- Quick tiles ---------- */

const TILES: ReadonlyArray<{ icon: ReactNode; label: string; on?: boolean; hari?: boolean }> = [
  { icon: <Wifi />, label: "Internet", on: true },
  { icon: <Bluetooth />, label: "Bluetooth" },
  { icon: <Flashlight />, label: "Flashlight" },
  { icon: <Eye />, label: "Reading mode" },
  { icon: <ScanLine />, label: "Scanner" },
  { icon: <Video />, label: "Screen recorder" },
  { icon: <Zap />, label: "Wake computer", hari: true },
  { icon: <Send />, label: "Send to computer", hari: true },
];

/** Android quick settings: Hari's Wake computer and Send to computer tiles. */
export function PhQuickTiles(): ReactNode {
  return (
    <PhoneShell tab={null} shade>
      <div className="flex flex-col gap-5 px-6 pt-4">
        <div>
          <div className="text-[40px] font-light leading-none tabular-nums">9:41</div>
          <div className="mt-1.5 text-[15px] text-ph-ink-2">Monday, 7 December</div>
        </div>
        <div className="relative flex h-[48px] items-center gap-3 overflow-hidden rounded-full bg-ph-raise px-4 text-[15px] [&_svg]:size-[18px]">
          <span className="absolute inset-y-0 left-0 w-[64%] rounded-full bg-ph-ink/85" aria-hidden />
          <Sun className="relative text-ph-base" />
        </div>
        <ul className="grid grid-cols-4 gap-x-2 gap-y-5">
          {TILES.map((t, i) => (
            <li key={t.label} className="flex flex-col items-center gap-2 text-center">
              <span
                {...(i === 6 ? { ...hxIn("press", 900), ...hxKey(true) } : {})}
                className={cn(
                  "grid size-[64px] place-items-center rounded-full [&_svg]:size-[24px]",
                  t.on ? "bg-ph-ink text-ph-base" : t.hari ? "bg-ph-accent-soft text-ph-accent ring-1 ring-ph-accent/40" : "bg-ph-raise-2",
                )}
              >
                {t.icon}
              </span>
              <span className="text-[13.5px] leading-tight text-ph-ink-2">{t.label}</span>
            </li>
          ))}
        </ul>
        <div {...hxIn("rise", 1500)} className="rounded-[24px] bg-ph-card p-4 ring-1 ring-ph-stroke">
          <div className="flex items-center gap-2 text-[13px] text-ph-ink-2">
            <Zap className="size-[13px] text-ph-accent" /> Hari · now
          </div>
          <div className="mt-1 text-[15.5px] font-medium">Waking your computer</div>
          <div className="text-[15px] text-ph-ink-2">Your sessions come back as soon as it is on.</div>
        </div>
      </div>
    </PhoneShell>
  );
}

/** Every screen, by name, for the gallery and `/design`. */
export const PHONE_SCREENS = {
  share: { label: "Share", Screen: () => <PhShare /> },
  computer: { label: "Computer", Screen: PhComputer },
  apps: { label: "Running apps", Screen: PhApps },
  recent: { label: "Recent", Screen: () => <PhRecent /> },
  more: { label: "More menu", Screen: () => <PhRecent more /> },
  tiles: { label: "Quick tiles", Screen: PhQuickTiles },
  approval: { label: "Approval", Screen: () => <PhShare approval fresh={3600} /> },
} as const;

export type PhoneScreenId = keyof typeof PHONE_SCREENS;
