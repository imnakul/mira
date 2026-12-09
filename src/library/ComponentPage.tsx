"use client";

import { useRouter } from "next/navigation";
import { type ReactNode, useCallback, useSyncExternalStore } from "react";
import type { HariReleaseInfo } from "@/lib/releases";
import { GALLERY } from "@/sections/gallery/entries";
import { useOffscreenPause } from "@/ui/SmoothProviders";
import { ComponentSection, readView, type View } from "./ComponentSection";
import { BY_ID } from "./catalog";
import { useSearch } from "./Shell";

const ENTRY = new Map(GALLERY.flatMap((g) => g.entries.map((e) => [e.id, e])));
const subscribeNothing = (): (() => void) => () => {};

/** The live component for one page. A tag click goes back to the index, filtered by that tag. */
export function ComponentPage({ id, release }: { id: string; release: HariReleaseInfo }): ReactNode {
  const router = useRouter();
  useOffscreenPause(id);
  const { setTag, setQuery } = useSearch();
  const initialView = useSyncExternalStore<View>(subscribeNothing, readView, () => "visual");
  const onTag = useCallback(
    (t: string) => {
      setQuery("");
      setTag(t);
      router.push("/");
    },
    [router, setQuery, setTag],
  );
  const entry = ENTRY.get(id);
  const item = BY_ID.get(id);
  if (!entry || !item) return null;
  return <ComponentSection entry={entry} group={item.groupTitle} index={item.index} release={release} initialView={initialView} onTag={onTag} />;
}
