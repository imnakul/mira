/** Rebuilt Hari UI. Tiles import from "@/ui/mock" only. */
export { HariWindow, Sidebar, HARI_VIEWS, MOCK_PROJECTS, type HariView } from "./Window";
export { AgentPane, Composer, ComposerChip, useReveal, type AgentLine, type AgentScript } from "./Agent";
export { WhiteboardView, BrowserView, ActivityView, TasksView, BrowserChrome } from "./Views";
export { PhoneFrame, Notification, PhoneChats, SharePanel, WakeCard, type PhoneChat, type ShareItem } from "./Phone";
export { FocusGrid, ChatView, ShareDesktopView, AppearanceView, useAppearanceCycle, type AppearanceCycle } from "./Scenes";
export { AgentSwitchDemo, WhiteboardDemo, BrowserDemo, ActivityDemo, PhoneShareDemo } from "./Spotlights";
export { FocusDemo, BoardDemo, OrchestratorDemo, MonoDemo, InteractiveDemo } from "./ManyAgents";
export { HarnessShell, HARNESS_SIZE, HX_CHATS, type HarnessNav, type HarnessChat } from "./harness/Shell";
export { HxAgents, HxWhiteboard, HxBrowser, HxActivity, HxPhone } from "./harness/OneWindowViews";
export { HxFocus, HxBoard, HxOrchestrator, HxMonos, HxInteractive } from "./harness/ManyAgentsViews";
export { HxOverview, HxTasksMode, HxImprove, HxQueue, HxVisualAnswer, HxUsage, HxAccounts, HxContext, HxProcess, HxDebug } from "./harness/ThreadCostViews";
export { HxGit, HxPlan, HxTheme, HxIssues, HxMcp, HxEditor, HxWallpaper, HxZen, HxLook, HxWindows } from "./harness/DeskViews";
export {
  AgentsVisual,
  WhiteboardVisual,
  BrowserVisual,
  ActivityVisual,
  PhoneVisual,
  FocusVisual,
  BoardVisual,
  OrchestratorVisual,
  MonosVisual,
  InteractiveVisual,
} from "./visuals/FeatureVisuals";
export * from "./android";
