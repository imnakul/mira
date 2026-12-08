import type { ReactNode } from "react";
import { Library } from "@/library/Library";
import { getLatestRelease } from "@/lib/releases";

export default async function HomePage(): Promise<ReactNode> {
  // A few components show a live download button; they read the latest Hari release.
  const release = await getLatestRelease();
  return <Library release={release} />;
}
