"use client";

import { type ReactNode, useState } from "react";
import { HARI_PROVIDERS } from "@/data/providers";
import {
  Annotation,
  BandBackdrop,
  CurvedEdge,
  PeacockMascot,
  Bell,
  Button,
  Chip,
  ConnectorMark,
  Container,
  Download,
  ExpandingCards,
  GitBranch,
  GlidingTabs,
  Globe,
  Halftone,
  HariEmblem,
  Heading,
  SectionIntro,
  Kbd,
  ListChecks,
  ListPreview,
  LogoCluster,
  Marquee,
  MessageSquare,
  PauseButton,
  PenLine,
  Prop,
  PropCard,
  ProviderMark,
  RotatingWord,
  ScaleFrame,
  ScrollRing,
  Smartphone,
  SquareTerminal,
  Stage,
  StatusRing,
  Sticker,
  Text,
  Tile,
  CheckList,
  FeatureCell,
  FeatureRow,
  FeatureTag,
  Spotlight,
  Accordion,
  BentoCard,
  BentoPane,
  CropView,
  FocusTile,
  VisualBackdrop,
} from "@/ui";
import { PHONE_SCREENS, type PhoneScreenId, PhoneStage, AgentsVisual, HxAgents, HxOrchestrator, OrchestratorVisual, AgentSwitchDemo, BoardDemo, BrowserDemo, Composer, FocusDemo, InteractiveDemo, MonoDemo, OrchestratorDemo, Notification, PhoneChats, PhoneFrame, WakeCard } from "@/ui/mock";
import { HariScene } from "../features/HariScene";
import { TINY_DEMOS } from "@/tiles/tiny";

const COLORS = [
  ["pearl", "pearl-2", "pearl-3", "hairline"],
  ["ink", "ink-2", "ink-3"],
  ["stage", "stage-2", "stage-3", "stage-ink", "stage-ink-2", "stage-ink-3"],
  ["peacock", "peacock-glow", "peacock-blue", "peacock-green"],
  ["working", "needs", "done", "idle", "danger"],
  ["tint-teal", "tint-blue", "tint-purple", "tint-amber", "tint-rose", "tint-coral", "tint-green", "tint-slate"],
] as const;

const TYPE = [
  ["text-display", "Everything you work with."],
  ["text-title", "Your whole workday."],
  ["text-heading", "Four agents, one window."],
  ["text-lead", "Every AI agent, your tasks, browser and phone, together."],
  ["text-body", "Approve a step from the notification, then get back to your coffee."],
  ["text-small", "Free and MIT · Star on GitHub"],
  ["text-micro", "v0.16.0-local92"],
] as const;

const RADII = ["chip", "inner", "tile", "stage", "key"] as const;
const SHADOWS = ["tile", "stage", "float", "sticker"] as const;
const WALLS = ["dusk", "peacock", "meadow"] as const;

function Block({ title, note, children }: { title: string; note?: string; children: ReactNode }): ReactNode {
  return (
    <section className="border-t border-hairline py-14">
      <Heading as="h2" size="heading">
        {title}
      </Heading>
      {note ? (
        <Text size="small" className="mt-2 max-w-[44rem]">
          {note}
        </Text>
      ) : null}
      <div className="mt-8">{children}</div>
    </section>
  );
}

function Label({ children }: { children: ReactNode }): ReactNode {
  return <p className="mt-2 font-code text-micro text-ink-3">{children}</p>;
}

/** Every token and component in the library, for review. Dev only. */
export function DesignCatalogue(): ReactNode {
  const [tab, setTab] = useState<"agents" | "board" | "phone">("agents");
  const [card, setCard] = useState("a");
  const [paused, setPaused] = useState(false);
  const word = tab === "agents" ? "Agents" : tab === "board" ? "Whiteboard" : "your phone";

  return (
    <main className="flex-1 pb-32 pt-16">
      <Container>
        <div className="flex items-center gap-4">
          <HariEmblem size={48} priority />
          <div>
            <Heading as="h1" size="title">
              Design system
            </Heading>
            <Text size="small">Every token and component in src/ui. Source of truth: DESIGN.md.</Text>
          </div>
        </div>

        <Block title="Colour" note="Tokens in tokens.css. Sections and tiles use the classes, never raw values.">
          <div className="space-y-6">
            {COLORS.map((row) => (
              <div key={row[0]} className="flex flex-wrap gap-4">
                {row.map((c) => (
                  <div key={c} className="w-28">
                    <div className="h-16 rounded-chip ring-1 ring-hairline" style={{ background: `var(--color-${c})` }} />
                    <Label>{c}</Label>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Block>

        <Block title="Type" note="Page text switches between Hanken Grotesk and Geist in the variant panel. Hari UI is always Geist.">
          <div className="space-y-6">
            {TYPE.map(([cls, sample]) => (
              <div key={cls}>
                <p className={`${cls} text-ink`}>{sample}</p>
                <Label>{cls}</Label>
              </div>
            ))}
            <div className="flex flex-wrap gap-8">
              <p className="font-ui text-body text-ink">font-ui · Geist</p>
              <p className="font-code text-body text-ink">font-code · Geist Mono</p>
              <p className="font-note text-lead text-ink">font-note · Shantell Sans</p>
            </div>
          </div>
        </Block>

        <Block title="Radii and shadows">
          <div className="flex flex-wrap gap-6">
            {RADII.map((r) => (
              <div key={r}>
                <div className="size-24 bg-pearl-2 ring-1 ring-hairline" style={{ borderRadius: `var(--radius-${r})` }} />
                <Label>rounded-{r}</Label>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-8">
            {SHADOWS.map((s) => (
              <div key={s}>
                <div className="size-28 rounded-tile bg-pearl-2" style={{ boxShadow: `var(--shadow-${s})` }} />
                <Label>shadow-{s}</Label>
              </div>
            ))}
          </div>
        </Block>

        <Block title="Surfaces" note="Glass lives inside stages only, with at most 3 blurred elements on screen.">
          <div className="grid gap-4 md:grid-cols-3">
            {WALLS.map((w) => (
              <div key={w}>
                <Stage wall={w} className="h-48">
                  <div className="flex h-full items-center justify-center">
                    <div className="hari-glass rounded-inner px-4 py-3 font-ui text-ui text-stage-ink">Glass over {w}</div>
                  </div>
                </Stage>
                <Label>Stage wall=&quot;{w}&quot;</Label>
              </div>
            ))}
          </div>
          <div className="hari-tray mt-6 grid gap-3 p-3 md:grid-cols-3">
            {["13 agents", "470+ additions", "Free · MIT"].map((s) => (
              <div key={s} className="hari-tray-tile p-6 text-heading font-semibold text-stage-ink">
                {s}
              </div>
            ))}
          </div>
          <Label>.hari-tray / .hari-tray-tile</Label>
        </Block>

        <Block title="Buttons and small pieces">
          <div className="flex flex-wrap items-center gap-3">
            <Button href="#" icon={<Download />}>
              Primary
            </Button>
            <Button href="#" variant="secondary">
              Secondary
            </Button>
            <Button href="#" variant="ghost">
              Ghost
            </Button>
            <Chip icon={<GitBranch size={14} />}>Chip</Chip>
            <Chip tone="accent">Accent chip</Chip>
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
            <ScrollRing />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-6">
            {(["idle", "working", "needs", "done"] as const).map((s) => (
              <span key={s} className="flex items-center gap-2 text-small text-ink-2">
                <StatusRing status={s} size={16} /> {s}
              </span>
            ))}
            <PauseButton paused={paused} onToggle={() => setPaused((p) => !p)} tone="light" />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            {HARI_PROVIDERS.map((p) => (
              <ProviderMark key={p.id} id={p.id} name={p.name} size={24} />
            ))}
          </div>
        </Block>

        <Block title="Section intro" note="The one way every section starts. Centred tag, title and one line; tone=stage on dark bands.">
          <SectionIntro tag="One window" title="Everything you work with, in one window." sub="Every AI agent, your tasks, browser and whiteboard, side by side." />
          <div className="mt-10 rounded-tile bg-stage py-12">
            <SectionIntro tone="stage" tag="Open source" title="Free, and yours." sub="Hari is open source and built with MonoCode." />
          </div>
        </Block>

        <Block title="Section intro: two-tone" note="variant duo (36px): the title, then the short grey answer line. On a dark band, tone=stage.">
          <SectionIntro variant="duo" tag="Many agents" title="Run five agents at once." line="Keep up with all of them." />
          <div className="mt-10 rounded-tile bg-stage py-12">
            <SectionIntro tone="stage" variant="duo" tag="Open source" title="Free, and yours." line="Bring the agents you already pay for." />
          </div>
        </Block>

        <Block title="Accordion" note="One answer open at a time; opening another closes the first.">
          <Accordion
            className="max-w-3xl"
            items={[
              { id: "a", title: "Is Hari free?", body: <p className="pb-6 text-body text-ink-2">Yes. MIT, and it uses the plans you already pay for.</p> },
              { id: "b", title: "Does it work on Mac?", body: <p className="pb-6 text-body text-ink-2">Windows and Android today.</p> },
            ]}
          />
        </Block>

        <Block title="Bento pane and cards" note="One wide card (side), then pairs (stack). Visuals are Spotlights with inset, always on their whole wallpaper.">
          <BentoPane className="md:grid-cols-2">
            <BentoCard
              className="md:col-span-2"
              layout="side"
              title="Every agent in one chat."
              line="Start with Claude, carry on with Codex."
              visual={<Spotlight wall="moon-lake" label="the agent switch" inset>{(loop) => <AgentSwitchDemo loop={loop} />}</Spotlight>}
            />
            <BentoCard title="A half card" line="Visual on top, text at the bottom-left." visual={<Spotlight wall="rain" label="the agent switch" inset>{(loop) => <AgentSwitchDemo loop={loop} />}</Spotlight>} />
            <BentoCard title="Another card" line="Every card keeps its whole wallpaper." visual={<Spotlight wall="dusk-swing" label="the agent switch" inset>{(loop) => <AgentSwitchDemo loop={loop} />}</Spotlight>} />
          </BentoPane>
        </Block>

        <Block title="Tabs and the following word">
          <Heading as="p" size="heading">
            Your whole workday, with <RotatingWord word={word} />
          </Heading>
          <GlidingTabs
            className="mt-6"
            layoutId="design-tabs"
            ariaLabel="Example tabs"
            value={tab}
            onChange={setTab}
            options={[
              { id: "agents", label: "Agents" },
              { id: "board", label: "Whiteboard" },
              { id: "phone", label: "Phone" },
            ]}
          />
        </Block>

        <Block title="Expanding cards">
          <ExpandingCards
            value={card}
            onChange={setCard}
            heightClassName="md:h-[320px]"
            cards={[
              { id: "a", label: "Agents", icon: <MessageSquare />, tint: "var(--color-tint-teal)", content: <Halftone className="size-full" /> },
              { id: "b", label: "Whiteboard", icon: <PenLine />, tint: "var(--color-tint-purple)", content: <Halftone className="size-full" /> },
              { id: "c", label: "Tasks", icon: <ListChecks />, tint: "var(--color-tint-amber)", content: <Halftone className="size-full" /> },
            ]}
          />
        </Block>

        <Block title="List with a live preview">
          <ListPreview
            label="Example small things"
            items={[
              { id: "queue", title: "Queue", line: "Type the next message while it works." },
              { id: "copy", title: "Copy as Markdown", line: "One click, ready to paste." },
              { id: "usage", title: "Usage", line: "Every account's limits in one place." },
            ]}
            renderPreview={(id, playing) => {
              const Demo = TINY_DEMOS[id as keyof typeof TINY_DEMOS];
              return (
                <Stage wall="dusk" className="aspect-[520/330]">
                  <ScaleFrame width={520} height={330}>
                    <Demo playing={playing} />
                  </ScaleFrame>
                </Stage>
              );
            }}
          />
        </Block>

        <Block title="Marquee and logo cluster">
          <Marquee label="Agents">
            {HARI_PROVIDERS.map((p) => (
              <span key={p.id} className="mx-3 inline-flex items-center gap-2 text-small text-ink-2">
                <ProviderMark id={p.id} name={p.name} size={18} /> {p.name}
              </span>
            ))}
          </Marquee>
          <LogoCluster
            className="mt-8"
            items={[
              { id: "tasks", label: "Tasks", mark: <ListChecks /> },
              { id: "web", label: "Browser", mark: <Globe /> },
              { id: "phone", label: "Phone", mark: <Smartphone /> },
            ]}
          />
        </Block>

        <Block title="Tile">
          <div className="grid gap-4 md:grid-cols-2">
            <Tile title="Copy as Markdown." line="One click, ready to paste anywhere." wall="dusk">
              <ScaleFrame width={520} height={330}>
                <TINY_DEMOS.copy playing />
              </ScaleFrame>
            </Tile>
            <Tile title="Notifications." line="Every agent that needs you, in one list." wall="peacock">
              <ScaleFrame width={520} height={330}>
                <TINY_DEMOS.bell playing />
              </ScaleFrame>
            </Tile>
          </div>
        </Block>

        <Block title="Detail layer" note="Notes, stickers, props and the curved edge. Each is its own switch in the variant panel.">
          <div className="relative flex flex-wrap items-end gap-12 py-8">
            <Annotation arrow="down-right">4 agents, 1 window</Annotation>
            <Annotation arrow="right" tone="peacock" rotate={2}>
              free, forever
            </Annotation>
            <Sticker icon={<SquareTerminal />} tint="var(--color-tint-slate)" />
            <Sticker icon={<Bell />} tint="var(--color-tint-amber)" rotate={10} />
            <Prop alt="Notes" width={180} height={110} depth={0} rotate={-3}>
              <PropCard icon={<PenLine />} title="Notes" tint="var(--color-tint-rose)">
                <p className="text-ui-sm text-ink">Landing plan</p>
                <span className="mt-2 block h-1 w-4/5 rounded-full bg-ink/10" />
              </PropCard>
            </Prop>
            <Sticker icon={<ConnectorMark id="github" size={28} />} tint="var(--color-pearl-2)" rotate={-6} size={60} />
            <Sticker icon={<ConnectorMark id="clickup" size={28} />} tint="var(--color-pearl-2)" rotate={5} size={60} />
            <Sticker icon={<ConnectorMark id="linear" size={28} />} tint="var(--color-pearl-2)" rotate={-3} size={60} />
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {(["aurora", "wallpaper"] as const).map((k) => (
              <div key={k}>
                <div className="relative h-40 overflow-hidden rounded-tile bg-stage">
                  <BandBackdrop kind={k} />
                </div>
                <Label>BandBackdrop kind=&quot;{k}&quot;</Label>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div>
              <div className="relative h-40 overflow-hidden rounded-tile bg-stage">
                <CurvedEdge edge="top" depth={48} />
              </div>
              <Label>CurvedEdge edge=&quot;top&quot;</Label>
            </div>
            <div>
              <div className="flex h-40 items-center justify-center rounded-tile bg-pearl-2">
                <PeacockMascot />
              </div>
              <Label>PeacockMascot (SendClick and FeatherCursor are on /gallery)</Label>
            </div>
          </div>
        </Block>

        <Block title="Paper features" note="The white feature section: a tinted tag, checks, and a Spotlight (one feature, one motion, wallpaper fading into the page). FeatureRow alternates; FeatureCell sits in the dashed grid.">
          <div className="hari-paper flex flex-col gap-10 rounded-tile p-8">
            <div className="flex flex-wrap gap-2">
              <FeatureTag tint="teal">Agents</FeatureTag>
              <FeatureTag tint="amber">Whiteboard</FeatureTag>
              <FeatureTag tint="blue">Browser</FeatureTag>
              <FeatureTag tint="purple">Activity</FeatureTag>
              <FeatureTag tint="coral">Phone</FeatureTag>
            </div>
            <CheckList items={["One short line per check", "Plain words, no full stops"]} />
            <FeatureRow
              tag="Agents"
              tint="teal"
              title="Every agent in one chat."
              bullets={["13 agents in one menu", "Switch mid-chat and keep the whole thread"]}
              visual={<Spotlight wall="moon-lake" label="the agent switch">{(loop) => <AgentSwitchDemo loop={loop} />}</Spotlight>}
            />
            <div className="grid border-y border-dashed border-hairline md:grid-cols-2">
              <FeatureCell
                title="Your dev servers, one click away."
                line="Open what's running, point at a button, and it lands in the chat."
                className="md:border-r md:border-dashed md:border-hairline"
                visual={<Spotlight wall="dusk-swing" label="the browser pick">{(loop) => <BrowserDemo loop={loop} />}</Spotlight>}
              />
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              <FeatureCell title="FocusDemo" line="Many agents demo." visual={<Spotlight wall="misty-dawn" label="Focus mode">{(loop) => <FocusDemo loop={loop} />}</Spotlight>} />
              <FeatureCell title="BoardDemo" line="Many agents demo." visual={<Spotlight wall="sunset" label="the board">{(loop) => <BoardDemo loop={loop} />}</Spotlight>} />
              <FeatureCell title="OrchestratorDemo" line="Many agents demo." visual={<Spotlight wall="moon-lake" label="the orchestrator">{(loop) => <OrchestratorDemo loop={loop} />}</Spotlight>} />
              <FeatureCell title="MonoDemo" line="Many agents demo." visual={<Spotlight wall="rain" label="a Mono">{(loop) => <MonoDemo loop={loop} />}</Spotlight>} />
              <FeatureCell title="InteractiveDemo" line="Many agents demo." visual={<Spotlight wall="dusk-swing" label="Interactive Claude">{(loop) => <InteractiveDemo loop={loop} />}</Spotlight>} />
            </div>
          </div>
        </Block>

        <Block title="Focus tiles" note="Cards = Harness or Visual. A borderless tile on the well, caption at the bottom-left. Harness: the whole Hari window, cropped to one area with one corner crisp (CropView). Visual: an abstract picture in page colours.">
          <div className="grid gap-4 md:grid-cols-12">
            <FocusTile className="md:col-span-7" title="Every agent in one chat." line="CropView anchor tl, motion moment.">
              <CropView focus={{ x: 0, y: 0, w: 960 }} anchor="tl" motion="moment">
                <HxAgents />
              </CropView>
            </FocusTile>
            <FocusTile className="md:col-span-5" title="One lead agent, four helpers." line="CropView anchor tr, spot.">
              <CropView focus={{ x: 820, y: 0, w: 620 }} anchor="tr" spot>
                <HxOrchestrator />
              </CropView>
            </FocusTile>
            <FocusTile className="md:col-span-5" title="AgentsVisual." line="VisualBackdrop glow.">
              <VisualBackdrop kind="glow" tint="coral" />
              <AgentsVisual />
            </FocusTile>
            <FocusTile className="md:col-span-7" title="OrchestratorVisual." line="VisualBackdrop grain.">
              <VisualBackdrop kind="grain" />
              <OrchestratorVisual />
            </FocusTile>
          </div>
        </Block>

        <Block title="Android app" note="PhoneShell plus one component per screen, in @/ui/mock/android. Always dark (ph-* tokens); the accent is --color-ph-accent. Demo data only. PhoneStage scales the 406×864 phone to its card and rises it in once in view.">
          <div className="grid gap-4 md:grid-cols-3">
            {(Object.keys(PHONE_SCREENS) as PhoneScreenId[]).map((id) => {
              const { label, Screen } = PHONE_SCREENS[id];
              return (
                <FocusTile key={id} title={label} line={id} place="top" tone="dark">
                  <PhoneStage motion="still" fit={0.66} top={112}>
                    <Screen />
                  </PhoneStage>
                </FocusTile>
              );
            })}
          </div>
        </Block>

        <Block title="Rebuilt Hari UI" note="From @/ui/mock. These render at the app's real size inside a ScaleFrame.">
          <Stage wall="dusk">
            <ScaleFrame width={1280} height={780} max={1}>
              <HariScene view="chats" playing id="design-scene" clock="10:30" />
            </ScaleFrame>
          </Stage>
          <div className="mt-6 grid items-start gap-6 md:grid-cols-[auto_1fr]">
            <div className="origin-top-left scale-[0.8]">
              <PhoneFrame clock="13:05">
                <PhoneChats
                  chats={[
                    { provider: "claude", name: "Landing hero", project: "hari-landing", status: "working", line: "Editing HeroSection.tsx" },
                    { provider: "codex", name: "Share resume", project: "mono-clone", status: "needs", line: "Wants to run git push" },
                  ]}
                />
              </PhoneFrame>
            </div>
            <Stage wall="peacock" className="p-6">
              <div className="flex max-w-[420px] flex-col gap-4">
                <Notification title="Codex needs you" body="Wants to run git push" provider="codex" actions={["Approve", "Deny"]} visible />
                <WakeCard awake={false} />
                <Composer text="sketch the login flow" typing={false} />
              </div>
            </Stage>
          </div>
        </Block>
      </Container>
    </main>
  );
}
