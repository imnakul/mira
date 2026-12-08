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

export const GROUPS: { id: string; title: string }[] = catalog.groups;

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
});

export const BY_SLUG = new Map(ITEMS.map((x) => [x.slug, x]));
export const BY_ID = new Map(ITEMS.map((x) => [x.id, x]));

export const href = (x: Pick<Item, "slug">): string => `/components/${x.slug}`;

/** One line for search results and share cards: the plain name, then what it is. */
export function describe(x: Item): string {
  const text = `${x.name}, also called “${x.aka}”. ${x.plain}`;
  return text.length > 300 ? `${text.slice(0, 297).replace(/\s+\S*$/, "")}…` : text;
}
