"use client";

import { Battery, Clipboard, FileText, Image as ImageIcon, Monitor, Power, Signal, Wifi } from "lucide-react";
import type { ReactNode } from "react";
import type { ProviderGlyphId } from "@/data/providers";
import { cn } from "../cn";
import { ProviderMark } from "../primitives/ProviderMark";
import { type AgentStatus, StatusRing } from "../primitives/StatusRing";
import { WALL_CLASS, type Wallpaper } from "../primitives/Stage";

interface PhoneFrameProps {
  children: ReactNode;
  wall?: Wallpaper;
  clock?: string | null;
  className?: string;
  /** Overlay layer (notifications) above the screen. */
  overlay?: ReactNode;
}

/** An Android phone running Hari. Designed at 300×620. */
export function PhoneFrame({ children, wall = "peacock", clock, className, overlay }: PhoneFrameProps): ReactNode {
  return (
    <div className={cn("relative h-[620px] w-[300px] rounded-[42px] bg-[#08090b] p-[9px] shadow-float ring-1 ring-white/12", className)}>
      <div className="relative isolate flex size-full flex-col overflow-hidden rounded-[34px] font-ui text-stage-ink">
        <div aria-hidden className={cn("absolute inset-0 -z-20", WALL_CLASS[wall])} />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[rgb(10_12_16/0.45)]" />
        <div className="flex h-8 shrink-0 items-center justify-between px-6 pt-1 text-[11px] text-stage-ink">
          <span className="font-medium tabular-nums">{clock ?? "10:42"}</span>
          <span aria-hidden className="absolute left-1/2 top-2.5 size-3 -translate-x-1/2 rounded-full bg-black" />
          <span className="flex items-center gap-1">
            <Signal className="size-3" />
            <Wifi className="size-3" />
            <Battery className="size-3.5" />
          </span>
        </div>
        <div className="relative min-h-0 flex-1">{children}</div>
        {overlay ? <div className="pointer-events-none absolute inset-x-2 top-9">{overlay}</div> : null}
      </div>
    </div>
  );
}

interface NotificationProps {
  title: string;
  body: string;
  provider?: ProviderGlyphId;
  actions?: readonly string[];
  /** Which action looks pressed. */
  pressed?: string;
  visible: boolean;
  className?: string;
}

/** An Android notification from Hari, with actions (Approve / Deny). */
export function Notification({ title, body, provider = "claude", actions, pressed, visible, className }: NotificationProps): ReactNode {
  return (
    <div
      className={cn(
        "rounded-[20px] bg-[rgb(36_38_44/0.94)] p-3 text-stage-ink shadow-float ring-1 ring-white/10 transition-[opacity,transform] duration-300 ease-out",
        visible ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0",
        className,
      )}
    >
      <p className="flex items-center gap-1.5 text-[10px] text-stage-ink-3">
        <span className="inline-flex size-4 items-center justify-center rounded-full bg-peacock">
          <span className="size-1.5 rounded-full bg-white" />
        </span>
        Hari · now
      </p>
      <p className="mt-1.5 flex items-center gap-1.5 text-[12px] font-semibold">
        <ProviderMark id={provider} name="" size={12} /> {title}
      </p>
      <p className="mt-0.5 font-code text-[11px] text-stage-ink-2">{body}</p>
      {actions ? (
        <div className="mt-2.5 flex gap-2">
          {actions.map((a) => (
            <span
              key={a}
              className={cn(
                "flex-1 rounded-md py-1.5 text-center text-[11px] font-medium transition-[transform,background-color] duration-150",
                a === pressed ? "scale-[0.96] bg-peacock-glow text-stage" : "bg-white/10 text-stage-ink",
              )}
            >
              {a}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export interface PhoneChat {
  provider: ProviderGlyphId;
  name: string;
  project: string;
  status: AgentStatus;
  line: string;
}

/** Hari's Sessions list on the phone. */
export function PhoneChats({ chats, title = "Sessions" }: { chats: readonly PhoneChat[]; title?: string }): ReactNode {
  return (
    <div className="flex h-full flex-col gap-2 px-3 pt-2">
      <p className="px-1 text-[20px] font-semibold tracking-tight">{title}</p>
      <ul className="flex flex-col gap-1.5">
        {chats.map((c) => (
          <li key={`${c.project}-${c.name}`} className="flex items-center gap-2.5 rounded-[14px] bg-white/7 p-2.5 ring-1 ring-white/6">
            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-black/40">
              <ProviderMark id={c.provider} name={c.name} size={16} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-1.5 text-[12px] font-medium">
                {c.name} <span className="font-normal text-stage-ink-3">· {c.project}</span>
              </span>
              <span className="block truncate text-[11px] text-stage-ink-2">{c.line}</span>
            </span>
            <StatusRing status={c.status} size={12} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export interface ShareItem {
  kind: "image" | "file" | "clip";
  name: string;
  meta: string;
}

const SHARE_ICON = { image: <ImageIcon />, file: <FileText />, clip: <Clipboard /> } as const;

/** Hari's Share panel: what moved between the phone and the computer. */
export function SharePanel({ items, shown, onPhone = true }: { items: readonly ShareItem[]; shown: number; onPhone?: boolean }): ReactNode {
  return (
    <div className="flex h-full flex-col gap-2 px-3 pt-2">
      <p className="flex items-center justify-between px-1">
        <span className="text-[20px] font-semibold tracking-tight">Share</span>
        <span className="inline-flex items-center gap-1 rounded-md bg-done/15 px-2 py-0.5 text-[10px] text-done">
          <Monitor className="size-3" /> {onPhone ? "Desk PC" : "Pixel 9"}
        </span>
      </p>
      <span className="flex items-center justify-center gap-1.5 rounded-[14px] bg-peacock-glow/15 py-2.5 text-[12px] font-medium text-peacock-glow ring-1 ring-peacock-glow/25">
        <Clipboard className="size-3.5" /> Send clipboard
      </span>
      <ul className="flex flex-col gap-1.5">
        {items.map((item, i) => (
          <li
            key={item.name}
            className="flex items-center gap-2.5 rounded-[12px] bg-white/7 p-2.5 ring-1 ring-white/6 transition-[opacity,transform] duration-300 ease-out"
            style={{ opacity: i < shown ? 1 : 0, transform: i < shown ? "none" : "translateY(6px)" }}
          >
            <span className="inline-flex size-7 items-center justify-center rounded-[8px] bg-black/35 text-stage-ink-2 [&>svg]:size-3.5">
              {SHARE_ICON[item.kind]}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[12px]">{item.name}</span>
              <span className="block text-[10px] text-stage-ink-3">{item.meta}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Wake-on-LAN card on the phone. */
export function WakeCard({ awake }: { awake: boolean }): ReactNode {
  return (
    <div className="flex flex-col items-center gap-3 rounded-[18px] bg-white/7 p-4 ring-1 ring-white/8">
      <span
        className={cn(
          "inline-flex size-14 items-center justify-center rounded-full transition-[background-color,box-shadow] duration-500",
          awake ? "bg-done/20 text-done shadow-[0_0_0_8px_rgb(70_195_123/0.12)]" : "bg-white/8 text-stage-ink-2",
        )}
      >
        <Power className="size-6" />
      </span>
      <p className="text-[13px] font-medium">{awake ? "Desk PC is awake" : "Wake Desk PC"}</p>
      <p className="text-[11px] text-stage-ink-3">{awake ? "Connected · 3 sessions resumed" : "Sends a magic packet on your Wi-Fi"}</p>
    </div>
  );
}
