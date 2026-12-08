// Builds src/library/sources.generated.json for the Code tab: for every gallery entry, the
// usage (its block in entries.tsx plus local helpers it calls) and the source files of the
// components it renders. Runs before dev and build; never edit the output by hand.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const src = path.join(root, "src");
const ENTRIES = path.join(src, "sections/gallery/entries.tsx");
const read = (p) => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");
const rel = (p) => path.relative(root, p).split(path.sep).join("/");

function resolveFile(spec, fromDir) {
  const base = spec.startsWith("@/") ? path.join(src, spec.slice(2)) : path.resolve(fromDir, spec);
  for (const c of [base + ".tsx", base + ".ts", path.join(base, "index.tsx"), path.join(base, "index.ts")]) {
    if (fs.existsSync(c)) return c;
  }
  return null;
}

/** name -> file, following `export { A, B as C } from "./x"` in barrel files. */
function barrel(file) {
  const map = {};
  const dir = path.dirname(file);
  for (const m of read(file).matchAll(/export\s*\{([^}]*)\}\s*from\s*"([^"]+)"/g)) {
    const target = resolveFile(m[2], dir);
    if (!target) continue;
    for (const part of m[1].split(",")) {
      const name = part.trim().replace(/^type\s+/, "").split(/\s+as\s+/).pop()?.trim();
      if (name) map[name] = target;
    }
  }
  return map;
}

const text = read(ENTRIES);
const dir = path.dirname(ENTRIES);
const imports = {};
for (const m of text.matchAll(/import\s*\{([^}]*)\}\s*from\s*"([^"]+)"/g)) {
  const file = resolveFile(m[2], dir);
  if (!file) continue;
  const isBarrel = /index\.tsx?$/.test(file);
  const names = isBarrel ? barrel(file) : null;
  for (const part of m[1].split(",")) {
    const name = part.trim().replace(/^type\s+/, "").split(/\s+as\s+/).pop()?.trim();
    if (!name) continue;
    imports[name] = names?.[name] ?? file;
  }
}

// Local helper components defined in entries.tsx.
const locals = {};
const fnRe = /^function ([A-Z]\w*)\(/gm;
const starts = [...text.matchAll(fnRe)].map((m) => ({ name: m[1], at: m.index }));
for (const s of starts) {
  const before = text.lastIndexOf("\n/**", s.at);
  const from = before >= 0 && text.slice(before, s.at).indexOf("*/") >= 0 && !text.slice(before, s.at).includes("\n}\n") ? before + 1 : s.at;
  const end = text.indexOf("\n}\n", s.at);
  locals[s.name] = text.slice(from, end + 2);
}

const tags = (code) => [...new Set([...code.matchAll(/<([A-Z]\w*)/g)].map((m) => m[1]))];

const gallery = text.slice(text.indexOf("export const GALLERY"));
const ids = [...gallery.matchAll(/\n\s*id: "([a-z0-9-]+)",\s*\n\s*term:/g)].map((m) => ({ id: m[1], at: m.index }));
const files = {};
const entries = {};
ids.forEach((e, i) => {
  const end = i + 1 < ids.length ? ids[i + 1].at : gallery.length;
  const block = gallery.slice(e.at, end);
  const cut = block.search(/\n\s*\},?\s*\n\s*\],/);
  const own = (cut >= 0 ? block.slice(0, cut) : block).replace(/\},?\s*\{?\s*$/, "").trim();
  const params = own.match(/params: (\{[^}]*\})/)?.[1];
  const render = own
    .slice(own.indexOf("render:"))
    .replace(/^render:\s*\([^)]*\)\s*=>\s*/, "")
    .replace(/,\s*$/, "")
    .trim();
  const head = params ? `// Settings this version uses (variants, set as data attributes): ${params}\n` : "";
  const usage = [head + render];
  const seen = new Set();
  const out = [];
  const visit = (code) => {
    for (const t of tags(code)) {
      if (seen.has(t)) continue;
      seen.add(t);
      if (locals[t]) {
        usage.push(locals[t]);
        visit(locals[t]);
      } else if (imports[t]) {
        const p = rel(imports[t]);
        if (!out.includes(p)) out.push(p);
      }
    }
  };
  visit(own);
  // One more level: sibling files (relative imports) the component renders, e.g. HeroSection -> HeroCompare.
  for (const p of [...out]) {
    const code = read(path.join(root, p));
    const used = new Set(tags(code));
    for (const m of code.matchAll(/import\s*\{([^}]*)\}\s*from\s*"(\.{1,2}\/[^"]+)"/g)) {
      const names = m[1].split(",").map((x) => x.trim().replace(/^type\s+/, "").split(/\s+as\s+/).pop()?.trim());
      if (!names.some((n) => n && used.has(n))) continue;
      const file = resolveFile(m[2], path.dirname(path.join(root, p)));
      if (file && out.length < 8 && !out.includes(rel(file))) out.push(rel(file));
    }
  }
  for (const p of out) files[p] ??= read(path.join(root, p));
  const deps = new Set();
  for (const p of out) {
    for (const m of files[p].matchAll(/from\s+"([^".@][^"]*|@(?!\/)[^"]*)"/g)) {
      const pkg = m[1].startsWith("@") ? m[1].split("/").slice(0, 2).join("/") : m[1].split("/")[0];
      if (pkg !== "react" && pkg !== "next") deps.add(pkg);
    }
  }
  entries[e.id] = { usage: usage.join("\n\n"), files: out, deps: [...deps].sort() };
});

// The catalogue the server pages read (titles, descriptions, URLs): entries.tsx is a client
// module, so its words are copied out here.
const STR = String.raw`"(?:[^"\\]|\\.)*"`;
const groupAt = [...gallery.matchAll(new RegExp(String.raw`\n\s*id: "([a-z0-9-]+)",\s*\n\s*title: (${STR})`, "g"))].map((m) => ({
  id: m[1],
  title: JSON.parse(m[2]),
  at: m.index,
}));
const catalog = {
  groups: groupAt.map(({ id, title }) => ({ id, title })),
  entries: ids.map((e, i) => {
    const end = i + 1 < ids.length ? ids[i + 1].at : gallery.length;
    const block = gallery.slice(e.at, end);
    const own = block.split(/\n\s*render:/)[0];
    const pick = (key) => {
      const m = own.match(new RegExp(String.raw`\b${key}: (${STR})`));
      return m ? JSON.parse(m[1]) : "";
    };
    const group = groupAt.filter((g) => g.at < e.at).pop();
    return { id: e.id, group: group?.id ?? "", term: pick("term"), plain: pick("plain"), off: /\n\s*off: true,/.test(own) };
  }),
};
fs.writeFileSync(path.join(src, "library/catalog.generated.json"), JSON.stringify(catalog));

const target = path.join(src, "library/sources.generated.json");
fs.writeFileSync(target, JSON.stringify({ entries, files }));
console.log(`sources: ${Object.keys(entries).length} components, ${Object.keys(files).length} files`);
