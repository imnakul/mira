import { BatteryFull, Ellipsis, History, MessageCircleMore, Monitor, MonitorSmartphone, Signal, Wifi } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../../cn";
import { type Wallpaper, WALL_CLASS } from "../../primitives/Stage";

/**
 * The Hari Android app, rebuilt in code from real screenshots (demo data only).
 * Designed at a phone's real size: a 390 × 848 screen in a thin body. Scale it with
 * `PhoneStage` or a CSS transform; never resize the parts.
 */
export const PHONE_SIZE = { width: 406, height: 864 } as const;

export type PhoneTab = "share" | "computer" | "sessions" | "recent" | "more";

const TABS: ReadonlyArray<{ id: PhoneTab; label: string; icon: ReactNode }> = [
  { id: "share", label: "Share", icon: <MonitorSmartphone /> },
  { id: "computer", label: "Computer", icon: <Monitor /> },
  { id: "sessions", label: "Sessions", icon: <MessageCircleMore /> },
  { id: "recent", label: "Recent", icon: <History /> },
  { id: "more", label: "More", icon: <Ellipsis /> },
];

interface PhoneShellProps {
  children: ReactNode;
  /** The selected tab, or null for screens without the app's tab bar (the quick settings shade). */
  tab?: PhoneTab | null;
  /** A fixed wallpaper. Unset: the photo wallpaper picked by the nearest `data-ph-wall` (garden or feather). */
  wall?: Wallpaper;
  /** Laid over the whole screen, above the tab bar (a notification banner, the More menu). */
  overlay?: ReactNode;
  /** A darker, greyer wallpaper, as behind Android's quick settings. */
  shade?: boolean;
  className?: string;
}

function StatusBar(): ReactNode {
  return (
    <div className="relative flex h-[40px] items-center justify-between px-7 text-[15px] font-medium tabular-nums text-ph-ink">
      <span>9:41</span>
      <span aria-hidden className="absolute left-1/2 top-[13px] size-[13px] -translate-x-1/2 rounded-full bg-black ring-[3px] ring-ph-frame" />
      <span className="flex items-center gap-1.5 [&_svg]:size-[14px]">
        <Signal />
        <Wifi />
        <BatteryFull />
      </span>
    </div>
  );
}

function TabBar({ tab }: { tab: PhoneTab }): ReactNode {
  return (
    <nav className="absolute inset-x-0 bottom-0 h-[96px] border-t border-ph-stroke bg-ph-base/70 px-1.5 pt-2">
      <ul className="grid grid-cols-5">
        {TABS.map((t) => (
          <li
            key={t.id}
            className={cn(
              "mx-auto flex w-[72px] flex-col items-center gap-1 rounded-[20px] py-2 text-[13px] [&_svg]:size-[21px] [&_svg]:stroke-[1.75]",
              t.id === tab ? "bg-ph-raise-2 text-ph-accent" : "text-ph-ink-2",
            )}
          >
            {t.icon}
            {t.label}
          </li>
        ))}
      </ul>
      <span aria-hidden className="absolute bottom-[8px] left-1/2 h-[4px] w-[108px] -translate-x-1/2 rounded-full bg-ph-ink/55" />
    </nav>
  );
}

/** The phone body, status bar, wallpaper and tab bar. Screens fill `children`. */
export function PhoneShell({ children, tab = "share", wall, overlay, shade = false, className }: PhoneShellProps): ReactNode {
  return (
    <div
      className={cn("hari-ph-body relative rounded-[54px] bg-ph-frame p-[8px] font-app text-ph-ink antialiased", className)}
      style={{ width: PHONE_SIZE.width, height: PHONE_SIZE.height }}
    >
      <div className="relative isolate size-full overflow-hidden rounded-[46px] bg-ph-base">
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
          <div className={cn("hari-ph-wall absolute inset-0", wall ? WALL_CLASS[wall] : "hari-ph-wall-photo")} />
          <div className={cn("absolute inset-0", shade ? "bg-ph-base/75" : "bg-ph-base/45")} />
        </div>
        <StatusBar />
        <div className={cn("absolute inset-x-0 top-[44px] overflow-hidden", tab ? "bottom-[96px]" : "bottom-0")}>{children}</div>
        {tab ? <TabBar tab={tab} /> : <span aria-hidden className="absolute bottom-[8px] left-1/2 h-[4px] w-[108px] -translate-x-1/2 rounded-full bg-ph-ink/55" />}
        {overlay}
      </div>
    </div>
  );
}
