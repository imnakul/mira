import catalog from "./catalog.generated.json";
import { FIRST_IMPORT, GKK, NAMES, type Source } from "./names";
import { RESEARCH } from "./research";

/** Everything a page, the sitemap or a share image needs about one component. Safe on the server. */
export interface Item {
  id: string;
  /** The URL part: `/components/<slug>`, made from the name. Renaming a component changes its URL. */
  slug: string;
  /** 1-based position in the library. */
  index: number;
  name: string;
  aka: string;
  term: string;
  plain: string;
  tags: string[];
  source: Source;
  from: string;
  added: string;
  group: string;
  groupTitle: string;
  off: boolean;
  researched: boolean;
}

export const slugify = (s: string): string =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const GROUP_TITLE = new Map(catalog.groups.map((g) => [g.id, g.title]));

/**
 * Show only some groups: NEXT_PUBLIC_MIRA_ONLY is a comma list of group ids, e.g. "premium" for the
 * Premium reference set. Unset shows everything. Every page, the sidebar, search, the counts, the
 * sitemap and the share images read from here, so hidden components are gone everywhere (their
 * pages 404). Numbers keep their place in the full library. Restart `next dev` after changing it.
 */
const ONLY = new Set(
  (process.env.NEXT_PUBLIC_MIRA_ONLY ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
);
const shown = (group: string): boolean => ONLY.size === 0 || ONLY.has(group);

export const GROUPS: { id: string; title: string }[] = catalog.groups.filter((g) => shown(g.id));

export const ITEMS: Item[] = catalog.entries.map((e, i) => {
  const n = NAMES[e.id];
  return {
    id: e.id,
    slug: slugify(n.name),
    index: i + 1,
    name: n.name,
    aka: n.aka,
    term: e.term,
    plain: e.plain,
    tags: n.tags,
    source: n.source ?? GKK,
    from: n.from ?? FIRST_IMPORT.from,
    added: n.added ?? FIRST_IMPORT.added,
    group: e.group,
    groupTitle: GROUP_TITLE.get(e.group) ?? "",
    off: e.off,
    researched: Boolean(RESEARCH[e.id]?.length),
  };
}).filter((x) => shown(x.group));

export const BY_SLUG = new Map(ITEMS.map((x) => [x.slug, x]));
export const BY_ID = new Map(ITEMS.map((x) => [x.id, x]));

export const href = (x: Pick<Item, "slug">): string => `/components/${x.slug}`;

/** One line for search results and share cards: the plain name, then what it is. */
export function describe(x: Item): string {
  const text = `${x.name}, also called “${x.aka}”. ${x.plain}`;
  return text.length > 300 ? `${text.slice(0, 297).replace(/\s+\S*$/, "")}…` : text;
}
