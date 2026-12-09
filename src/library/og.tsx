import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ReactNode } from "react";

// Satori can't read CSS variables, so the colours here mirror the dark page in src/ui/tokens.css
// and the logo (peach, cream, teal).
const CANVAS = "#1d2024";
const INK = "#eceef1";
const INK_2 = "#a9afb8";
const INK_3 = "#868c96";
const HAIRLINE = "rgba(255, 255, 255, 0.08)";
const TEAL = "#5fd0cc";

export const OG_SIZE = { width: 1200, height: 630 };

/** The Mira logo, read once at build time (Satori needs it inline). */
const MARK = `data:image/png;base64,${readFileSync(join(process.cwd(), "public/brand/mira-mark.png")).toString("base64")}`;

/** The share card: Mira logo, an eyebrow line, a big title, one line under it, chips and the address. */
export function OgCard({ kicker, title, line, chips, path }: { kicker: string; title: string; line: string; chips: string[]; path: string }): ReactNode {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        background: `radial-gradient(circle at 92% 6%, rgba(246, 178, 107, 0.22), transparent 45%), radial-gradient(circle at 78% 92%, rgba(60, 198, 198, 0.2), transparent 50%), ${CANVAS}`,
        color: INK,
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={MARK} width={64} height={64} alt="" />
        <span style={{ fontSize: 34, fontWeight: 600, letterSpacing: -0.6 }}>Mira</span>
        <span style={{ fontSize: 24, color: INK_3, marginLeft: 8 }}>{kicker}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontSize: title.length > 28 ? 68 : 84, fontWeight: 600, lineHeight: 1.02, letterSpacing: -2.4, maxWidth: 1040 }}>{title}</div>
        <div style={{ fontSize: 30, lineHeight: 1.35, color: INK_2, maxWidth: 980 }}>{line}</div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {chips.map((c) => (
            <span key={c} style={{ fontSize: 20, padding: "6px 14px", borderRadius: 999, background: "rgba(255, 255, 255, 0.07)", color: INK_2 }}>
              {c}
            </span>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: `1px solid ${HAIRLINE}`, paddingTop: 22, fontSize: 20, color: INK_2 }}>
        <span style={{ color: TEAL }}>{path}</span>
        <span>Live · code · agent prompt · MIT</span>
      </div>
    </div>
  );
}
