// Fails when a component in src/sections/gallery/entries.tsx has no names in src/library/names.ts,
// or names.ts keeps a name for a component that no longer exists.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const gallery = read("src/sections/gallery/entries.tsx");
const ids = [...gallery.slice(gallery.indexOf("export const GALLERY")).matchAll(/\n\s*id: "([a-z0-9-]+)",\s*\n\s*term:/g)].map((m) => m[1]);
const named = [...read("src/library/names.ts").matchAll(/^\s*"([a-z0-9-]+)":\s*\{/gm)].map((m) => m[1]);
const missing = ids.filter((id) => !named.includes(id));
const extra = named.filter((id) => !ids.includes(id));
const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
if (missing.length || extra.length || dupes.length) {
  if (missing.length) console.error("No names in names.ts for:", missing.join(", "));
  if (extra.length) console.error("names.ts has names for missing components:", extra.join(", "));
  if (dupes.length) console.error("Duplicate ids in entries.tsx:", dupes.join(", "));
  process.exit(1);
}
console.log(`names: all ${ids.length} components named`);
