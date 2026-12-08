import type { ReactNode } from "react";

// Satori can't read CSS variables, so the colours here mirror src/ui/tokens.css.
const PEARL = "#F5F6F7";
const INK = "#1A1C21";
const INK_2 = "#666B74";
const INK_3 = "#8A8F98";
const HAIRLINE = "#E2E4E8";
const PEACOCK = "#0E6E72";

export const OG_SIZE = { width: 1200, height: 630 };

const MARK = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#1a1c21"/><path d="M18 44V22l14 14 14-14v22" fill="none" stroke="#f5f6f7" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
)}`;

/** The share card: Murli UI mark, an eyebrow line, a big title, one line under it, chips and the address. */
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
        background: `radial-gradient(circle at 88% 8%, rgba(59, 179, 172, 0.18), transparent 55%), ${PEARL}`,
        color: INK,
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={MARK} width={52} height={52} alt="" />
        <span style={{ fontSize: 30, fontWeight: 600, letterSpacing: -0.6 }}>Murli UI</span>
        <span style={{ fontSize: 24, color: INK_3, marginLeft: 8 }}>{kicker}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontSize: title.length > 28 ? 68 : 84, fontWeight: 600, lineHeight: 1.02, letterSpacing: -2.4, maxWidth: 1040 }}>{title}</div>
        <div style={{ fontSize: 30, lineHeight: 1.35, color: INK_2, maxWidth: 980 }}>{line}</div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {chips.map((c) => (
            <span key={c} style={{ fontSize: 20, padding: "6px 14px", borderRadius: 999, background: "rgba(26, 28, 33, 0.06)", color: INK_2 }}>
              {c}
            </span>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: `1px solid ${HAIRLINE}`, paddingTop: 22, fontSize: 20, color: INK_2 }}>
        <span style={{ color: PEACOCK }}>{path}</span>
        <span>Live · code · agent prompt · MIT</span>
      </div>
    </div>
  );
}
