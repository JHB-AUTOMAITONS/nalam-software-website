#!/usr/bin/env node
// Build guard: every blog post must have its own unique featured image.
//   node scripts/check-blog-images.mjs            verify (exit 1 on violation)
//   node scripts/check-blog-images.mjs --backfill record existing unique images in the registry
// Posts listed in scripts/blog-images/legacy-shared-images.json are grandfathered
// (they still use shared stock images) and only warn. Every other post is strict.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { NEAR_DUPLICATE_DISTANCE, OG_HEIGHT, OG_WIDTH, dHash, hamming, legacyPath, publicPath, readJson, readPosts, registryPath, sha256 } from "./blog-images/lib.mjs";

const backfill = process.argv.includes("--backfill");
const posts = await readPosts();
const legacy = new Set((await readJson(legacyPath, { slugs: [] })).slugs);
const registry = await readJson(registryPath, { images: {} });
const errors = [], warnings = [];
const info = new Map();

for (const p of posts) {
  // Pre-registry images (11 existing unique ones) are unique but predate the size rule: warn only.
  const preRegistry = registry.images[p.slug]?.source === "pre-registry";
  const bad = (m) => (legacy.has(p.slug) || preRegistry ? warnings : errors).push(`${p.slug}: ${m}`);
  if (!p.src) { bad("no coverImage"); continue; }
  let buf;
  try { buf = await readFile(publicPath(p.src)); } catch { bad(`image file missing: ${p.src}`); continue; }
  const m = await sharp(buf).metadata();
  info.set(p.slug, { buf, hash: sha256(buf), dhash: await dHash(buf), meta: m });
  if (!legacy.has(p.slug)) {
    if (!p.src.startsWith("/images/blog/")) bad(`featured image must live in /images/blog/, got ${p.src}`);
    if (m.width !== OG_WIDTH || m.height !== OG_HEIGHT) bad(`image is ${m.width}x${m.height}, expected ${OG_WIDTH}x${OG_HEIGHT}`);
    if (p.width !== m.width || p.height !== m.height) bad(`declared width/height ${p.width}x${p.height} do not match file ${m.width}x${m.height}`);
    if (!p.alt || p.alt.length < 20) bad("alt text missing or too short");
    if (m.format !== "webp") bad(`expected WebP, got ${m.format}`);
  }
}
// Cross-post uniqueness: same path, same bytes, or near-identical picture.
const slugs = [...info.keys()];
for (let i = 0; i < slugs.length; i++) for (let j = i + 1; j < slugs.length; j++) {
  const A = slugs[i], B = slugs[j], x = info.get(A), y = info.get(B);
  const same = posts.find((p) => p.slug === A).src === posts.find((p) => p.slug === B).src || x.hash === y.hash;
  const near = !same && hamming(x.dhash, y.dhash) <= NEAR_DUPLICATE_DISTANCE;
  if (!same && !near) continue;
  const msg = `${same ? "shares an image" : "has a near-identical image"} with "${B}"`;
  const grandfathered = (s) => legacy.has(s) || registry.images[s]?.source === "pre-registry";
  if (grandfathered(A) && grandfathered(B)) continue; // pre-existing pair, summarised below
  errors.push(`${A}: ${msg}`);
}
// Registry record for every strict post.
for (const [slug, x] of info) {
  if (legacy.has(slug)) continue;
  const post = posts.find((p) => p.slug === slug);
  const r = registry.images[slug];
  if (backfill) {
    registry.images[slug] = { ...r, src: post.src, sha256: x.hash, dhash: x.dhash, width: x.meta.width, height: x.meta.height, bytes: x.buf.length, alt: post.alt, source: r?.source ?? "pre-registry", generatedAt: r?.generatedAt ?? null };
  } else if (!r) errors.push(`${slug}: no entry in the image registry (generate the image with scripts/blog-images/generate.mjs)`);
  else if (r.sha256 !== x.hash || r.src !== post.src) errors.push(`${slug}: registry does not match the file on disk (image changed or swapped)`);
}
if (backfill) {
  await mkdir(path.dirname(registryPath), { recursive: true });
  await writeFile(registryPath, JSON.stringify(registry, null, 2) + "\n");
  console.log(`Registry written with ${Object.keys(registry.images).length} entries.`);
  process.exit(0);
}
const legacyPosts = posts.filter((p) => legacy.has(p.slug));
if (legacyPosts.length) warnings.push(`${legacyPosts.length} legacy post(s) still use shared stock images: ${legacyPosts.map((p) => p.slug).join(", ")}`);
for (const slug of legacy) if (!posts.some((p) => p.slug === slug)) warnings.push(`legacy list names unknown slug "${slug}"`);
warnings.forEach((w) => console.warn(`check-blog-images: warning — ${w}`));
if (errors.length) {
  console.error(`\ncheck-blog-images: ${errors.length} problem(s):\n${errors.map((e) => ` - ${e}`).join("\n")}\n`);
  process.exit(1);
}
console.log(`check-blog-images: OK (${posts.length} posts, ${posts.length - legacyPosts.length} strict).`);
