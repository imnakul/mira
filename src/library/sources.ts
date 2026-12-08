"use client";

import { useEffect, useState } from "react";

export interface EntrySource {
  /** How the component is used (the render line, plus local demo helpers). */
  usage: string;
  /** Repo paths of the component's own files. */
  files: string[];
  /** npm packages those files import directly. */
  deps: string[];
}

export interface Sources {
  entries: Record<string, EntrySource>;
  files: Record<string, string>;
}

let pending: Promise<Sources> | null = null;

/** Loads the generated sources once, only when a Code or Prompt tab first opens. */
function load(): Promise<Sources> {
  pending ??= import("./sources.generated.json").then((m) => m.default as unknown as Sources);
  return pending;
}

export function useSources(): Sources | null {
  const [sources, setSources] = useState<Sources | null>(null);
  useEffect(() => {
    let live = true;
    void load().then((s) => {
      if (live) setSources(s);
    });
    return () => {
      live = false;
    };
  }, []);
  return sources;
}
