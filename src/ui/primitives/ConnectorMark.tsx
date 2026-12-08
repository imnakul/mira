import Image from "next/image";
import type { ReactNode } from "react";

export type ConnectorId = "github" | "clickup" | "linear";

const NAMES: Record<ConnectorId, string> = { github: "GitHub", clickup: "ClickUp", linear: "Linear" };

/** The brand mark of a tool Hari connects to (files in public/connectors). */
export function ConnectorMark({ id, size = 22 }: { id: ConnectorId; size?: number }): ReactNode {
  return <Image src={`/connectors/${id}.svg`} alt={NAMES[id]} width={size} height={size} className="shrink-0 object-contain" />;
}
