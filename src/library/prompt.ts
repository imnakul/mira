import type { GalleryEntry } from "@/sections/gallery/entries";
import { REPO_URL } from "./site";
import type { EntrySource } from "./sources";

interface PromptInput {
  entry: GalleryEntry;
  name: string;
  aka: string;
  group: string;
  source: EntrySource;
}

/** The ready-to-paste brief a coding agent needs to add one component to another project. */
export function buildPrompt({ entry, name, aka, group, source }: PromptInput): string {
  const deps = [...new Set(["motion", "lucide-react", ...source.deps])];
  return [
    `Add the "${name}" component from Murli UI to this project.`,
    "",
    `What it is: ${aka}. ${entry.plain}`,
    `Murli UI id: ${entry.id} (group: ${group}${entry.off ? "; marked retired, still usable" : ""})`,
    `Repository: ${REPO_URL}`,
    "",
    "Copy these files from the repository, keeping their paths:",
    ...source.files.map((f) => `- ${f}`),
    '- src/ui/ (the shared kit these files import from "@/ui": tokens.css, primitives, motion helpers), if this project does not have it yet',
    "",
    `Packages: ${deps.join(", ")}`,
    "",
    "How it is used:",
    "```tsx",
    source.usage,
    "```",
    "",
    "Rules:",
    "- Map colours, fonts, radii and shadows to this project's design tokens. No raw hex values or one-off sizes.",
    "- Animate only transform and opacity. Respect prefers-reduced-motion, and pause loops while off screen.",
    "- Replace the demo copy and data with this project's own content; keep the structure and motion.",
    "- Check it in light and dark, at 375px and 1440px wide, before you finish.",
  ].join("\n");
}
