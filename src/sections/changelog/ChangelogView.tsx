"use client";

import { type ReactNode, useDeferredValue, useMemo, useState, useSyncExternalStore } from "react";
import { FAMILIES, FEATURES, type FamilyId, familyOf, groupByDay, matchesQuery } from "@/data/changelog";
import { Container, GlidingTabs, SearchField } from "@/ui";
import { ByFeature } from "./ByFeature";
import { FeatureSheetProvider } from "./FeatureSheet";
import { Timeline } from "./Timeline";

type Filter = "all" | FamilyId;
type View = "days" | "features";

const FILTERS = [{ id: "all", label: "All" }, ...FAMILIES.map((f) => ({ id: f.id, label: f.label }))];
const VIEWS = [
  { id: "days", label: "Days" },
  { id: "features", label: "Features" },
] as const;

/** The view lives in the URL (?view=features) so a link opens the same view. */
const VIEW_EVENT = "hari-log-view";
function subscribe(onChange: () => void): () => void {
  window.addEventListener(VIEW_EVENT, onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener(VIEW_EVENT, onChange);
    window.removeEventListener("popstate", onChange);
  };
}
const readView = (): View => (new URLSearchParams(window.location.search).get("view") === "features" ? "features" : "days");

function useView(): [View, (next: View) => void] {
  const view = useSyncExternalStore(subscribe, readView, () => "days" as const);
  const change = (next: View): void => {
    const url = new URL(window.location.href);
    if (next === "features") url.searchParams.set("view", "features");
    else url.searchParams.delete("view");
    window.history.replaceState(window.history.state, "", url);
    window.dispatchEvent(new Event(VIEW_EVENT));
  };
  return [view, change];
}

/**
 * The changelog body: every feature by day or by feature, with a search box and a filter by kind
 * of work. A sticky index sits beside either view. Any row opens the full description in a sheet.
 */
export function ChangelogView(): ReactNode {
  const [view, setView] = useView();
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const q = useDeferredValue(query.trim());
  const features = useMemo(
    () => FEATURES.filter((f) => (filter === "all" || familyOf(f.area).id === filter) && matchesQuery(f, q)),
    [filter, q],
  );
  const days = useMemo(() => groupByDay(features), [features]);

  const controls = (
    <div className="mb-8 flex flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <SearchField value={query} onChange={setQuery} label="Search the changelog" placeholder="Search features" className="sm:flex-1" />
        <GlidingTabs options={VIEWS} value={view} onChange={setView} layoutId="log-view" ariaLabel="Show by" size="sm" className="self-start sm:self-auto" />
      </div>
      <div className="max-w-full overflow-x-auto hari-no-scrollbar">
        <GlidingTabs options={FILTERS} value={filter} onChange={(id) => setFilter(id as Filter)} layoutId="log-filter" ariaLabel="Kind of work" size="sm" />
      </div>
      {q ? (
        <p role="status" className="text-ui text-ink-3">
          {features.length} {features.length === 1 ? "match" : "matches"}
        </p>
      ) : null}
    </div>
  );
  const empty = <p className="py-16 text-center text-body text-ink-2">Nothing matches “{q}”.</p>;

  return (
    <FeatureSheetProvider>
      <Container className="max-w-[68rem] pb-24">
        {view === "days" ? (
          <Timeline key={`days-${filter}`} days={days} filters={controls} empty={empty} />
        ) : (
          <ByFeature key={`features-${filter}`} features={features} filters={controls} empty={empty} />
        )}
      </Container>
    </FeatureSheetProvider>
  );
}
