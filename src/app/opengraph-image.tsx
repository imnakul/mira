import { ImageResponse } from "next/og";
import { GROUPS, ITEMS } from "@/library/catalog";
import { OG_SIZE, OgCard } from "@/library/og";

export const alt = "Murli UI: premium UI components, each one live, with its code and a prompt for coding agents.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image(): ImageResponse {
  return new ImageResponse(
    (
      <OgCard
        kicker={`${ITEMS.filter((x) => !x.off).length} components`}
        title="Premium UI components, live."
        line="Each with its code, the research behind it and a prompt for Claude Code, Codex or Cursor."
        chips={GROUPS.slice(0, 6).map((g) => g.title)}
        path="murli-ui.nakulsrivastava.com"
      />
    ),
    { ...size },
  );
}
