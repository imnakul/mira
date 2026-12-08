"use client";

import type { ReactNode } from "react";
import { Activity, Check, CheckSquare, GitPullRequest, Globe, NotebookPen, PenLine, Prop, PropCard, ScaleFrame, Zap } from "@/ui";
import { Notification, PhoneFrame } from "@/ui/mock";

/**
 * Pieces of Hari floating at the hero edges with slight scroll depth: the phone,
 * seven feature cards, including a pull request. Screens 1400px and wider only, where
 * the sides have room; all above the stage.
 */
export function HeroProps(): ReactNode {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-0 hidden h-[900px] min-[1400px]:block">
      {/* Left side */}
      <Prop alt="Whiteboard" width={200} height={150} depth={-110} rotate={-6} className="absolute left-[1.5%] top-[120px]">
        <PropCard icon={<PenLine />} title="Whiteboard" tint="var(--color-tint-amber)">
          <svg viewBox="0 0 170 70" className="w-full text-ink-2">
            <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
              <rect x="4" y="18" width="46" height="30" rx="6" />
              <rect x="118" y="18" width="46" height="30" rx="6" />
              <path d="M54 33 C 74 24, 92 42, 112 33" />
              <path d="M106 29 l 7 4 -7 4" />
            </g>
            <text x="27" y="37" textAnchor="middle" className="fill-current font-note text-ui-sm">Login</text>
            <text x="141" y="37" textAnchor="middle" className="fill-current font-note text-ui-sm">Home</text>
          </svg>
        </PropCard>
      </Prop>

      <Prop alt="Notes" width={180} height={120} depth={-70} rotate={4} className="absolute left-[3%] top-[400px]">
        <PropCard icon={<NotebookPen />} title="Notes" tint="var(--color-tint-rose)">
          <p className="text-ui-sm text-ink">Landing plan</p>
          <span className="mt-2 block h-1 w-[90%] rounded-full bg-ink/10" />
          <span className="mt-1.5 block h-1 w-[70%] rounded-full bg-ink/10" />
          <span className="mt-1.5 block h-1 w-[80%] rounded-full bg-ink/10" />
        </PropCard>
      </Prop>

      <Prop alt="Activity" width={210} height={120} depth={-50} rotate={-3} className="absolute left-[1.5%] top-[680px]">
        <PropCard icon={<Activity />} title="Activity" tint="var(--color-tint-teal)">
          {[
            ["Hari", "var(--color-tint-teal)", "8%", "46%"],
            ["Browser", "var(--color-tint-blue)", "30%", "28%"],
            ["Phone", "var(--color-tint-purple)", "60%", "18%"],
          ].map(([label, tint, left, width]) => (
            <p key={label} className="mt-1.5 flex items-center gap-2 text-ui-sm text-ink-3">
              <span className="w-11">{label}</span>
              <span className="relative h-1.5 flex-1 rounded-full bg-ink/6">
                <span className="absolute inset-y-0 rounded-full" style={{ left, width, background: tint }} />
              </span>
            </p>
          ))}
        </PropCard>
      </Prop>


      {/* Right side */}
      <Prop alt="Hari on a phone" width={124} height={256} depth={-150} rotate={9} className="absolute right-[2%] top-[150px]">
        <ScaleFrame width={300} height={620} max={1}>
          <PhoneFrame
            clock="13:05"
            overlay={
              <Notification
                title="Codex wants to run git push"
                body="mono-clone · Share resume"
                provider="codex"
                actions={["Approve", "Deny"]}
                visible
                className="mt-2"
              />
            }
          >
            <span />
          </PhoneFrame>
        </ScaleFrame>
      </Prop>

      <Prop alt="Pull request" width={210} height={128} depth={-100} rotate={5} className="absolute left-[2%] top-[262px]">
        <PropCard icon={<GitPullRequest />} title="Pull request" tint="var(--color-tint-green)">
          <p className="text-ui-sm text-ink">#128 Share: resume uploads</p>
          <p className="mt-1.5 flex items-center gap-2 font-code text-ui-sm">
            <span className="text-tint-green">+42</span>
            <span className="text-tint-coral">−7</span>
            <span className="text-ink-3">3 files</span>
          </p>
          <p className="mt-1.5 flex items-center gap-1.5 text-ui-sm text-ink-2">
            <Check className="size-3.5 text-tint-green" /> Checks passed
            <span className="ml-auto rounded-md bg-tint-green px-2 py-0.5 text-ui-sm text-white">Merge</span>
          </p>
        </PropCard>
      </Prop>


      <Prop alt="Browser" width={210} height={130} depth={-80} rotate={-4} className="absolute right-[1.5%] top-[410px]">
        <PropCard icon={<Globe />} title="Browser" tint="var(--color-tint-blue)">
          <p className="rounded-key bg-ink/6 px-2 py-1 font-code text-ui-sm text-ink-3">localhost:3000</p>
          <div className="mt-2 rounded-key border border-dashed border-peacock/50 px-2 py-1.5 text-ui-sm text-ink-2">
            &lt;Hero /&gt; picked
          </div>
        </PropCard>
      </Prop>

      <Prop alt="Automations" width={210} height={110} depth={-60} rotate={3} className="absolute right-[1.5%] top-[600px]">
        <PropCard icon={<Zap />} title="Automations" tint="var(--color-tint-purple)">
          <p className="flex items-center gap-2 text-ui-sm text-ink-2">
            Weekdays 9:00 · Sum up new PRs
            <span className="ml-auto inline-flex h-3.5 w-6 items-center justify-end rounded-full bg-peacock p-0.5">
              <span className="size-2.5 rounded-full bg-white" />
            </span>
          </p>
        </PropCard>
      </Prop>

      <Prop alt="Tasks" width={200} height={120} depth={-40} rotate={-2} className="absolute right-[4%] top-[745px]">
        <PropCard icon={<CheckSquare />} title="Tasks" tint="var(--color-tint-green)">
          <p className="flex items-center gap-1.5 font-code text-ui-sm text-ink-3">
            <span className="size-1.5 rounded-full bg-tint-purple" /> CU-421
          </p>
          <p className="mt-1 text-ui-sm text-ink">Hero: four agents loop</p>
        </PropCard>
      </Prop>
    </div>
  );
}
