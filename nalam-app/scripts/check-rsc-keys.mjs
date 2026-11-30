// Regression guard: React keys must never look like URL paths in the built
// HTML/RSC payload. Google extracts path-like strings from the flight data
// and crawls them (e.g. key "/contact-316" -> 404). See renderInline() in
// src/app/blog/[slug]/page.tsx.
//
// Usage: npm run build && npm run check:rsc-keys [dir]
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(process.argv[2] ?? ".next/server/app");
// Matches a flight-payload element key: ["$","$L13","<key>",{"props"...
// i.e. a quoted string starting with "/" or "http" used in the key slot.
const keyPattern = /\\"\$L?[0-9a-z]*\\",\\"((?:\/|https?:)[^"\\]*)\\",\{/g;

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (/\.(html|rsc|segment\.rsc)$/.test(entry.name)) yield full;
  }
}

const offenders = new Map();
let files = 0;
for await (const file of walk(root)) {
  files++;
  const content = await readFile(file, "utf8");
  for (const m of content.matchAll(keyPattern)) {
    const list = offenders.get(file) ?? new Set();
    list.add(m[1]);
    offenders.set(file, list);
  }
}

if (files === 0) {
  console.error(`check-rsc-keys: no HTML/RSC files found under ${root}. Run the build first.`);
  process.exit(2);
}
if (offenders.size > 0) {
  let total = 0;
  for (const [file, keys] of offenders) {
    total += keys.size;
    console.error(`${path.relative(process.cwd(), file)}: ${[...keys].slice(0, 5).join(", ")}${keys.size > 5 ? ", …" : ""}`);
  }
  console.error(`check-rsc-keys: FAIL — ${total} path-like React key(s) in ${offenders.size} file(s).`);
  process.exit(1);
}
console.log(`check-rsc-keys: OK — scanned ${files} files, no path-like React keys.`);
