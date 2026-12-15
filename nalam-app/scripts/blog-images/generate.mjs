#!/usr/bin/env node
// Generates a NEW, unique AI featured image for one blog post, optimises it,
// records it in the registry and wires it into the post. See BLOG-IMAGES.md.
//
//   OPENAI_API_KEY=... node scripts/blog-images/generate.mjs \
//     --slug laboratory-sample-tracking-software \
//     --title "Laboratory Sample Tracking Software" --keyword "laboratory sample tracking software" \
//     --concept "close-up of a technician scanning a barcoded blood-sample tube beside a rack of tubes" \
//     --alt "Technician scanning a barcoded sample tube in a diagnostic laboratory"
//
//   --input <file>   use an image produced elsewhere instead of calling the API
//   --dry-run        run every check, write nothing
//
// Fails loudly (exit 1) and writes NOTHING if generation, validation or the
// uniqueness check fails. It never falls back to an existing image.
import { readFile, writeFile, mkdir, rename, access } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";
import sharp from "sharp";
import {
  OG_HEIGHT, OG_WIDTH, NEAR_DUPLICATE_DISTANCE, blogImageDir, dHash, hamming, publicPath,
  readJson, readPosts, registryPath, root, sha256,
} from "./lib.mjs";

const { values: a } = parseArgs({ options: {
  slug: { type: "string" }, title: { type: "string" }, keyword: { type: "string" },
  concept: { type: "string" }, alt: { type: "string" }, input: { type: "string" },
  "dry-run": { type: "boolean", default: false },
} });
const fail = (m) => { console.error(`\nblog-image: FAILED — ${m}\nNothing was written and the post was NOT updated. Do not publish until this is resolved.`); process.exit(1); };
for (const k of ["slug", "title", "keyword", "concept"]) if (!a[k]) fail(`missing --${k}`);
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(a.slug)) fail("--slug must be kebab-case");
const alt = a.alt ?? `${a.title}: ${a.concept}`;
if (alt.length < 20) fail("alt text too short to be descriptive");

const posts = await readPosts();
const post = posts.find((p) => p.slug === a.slug);
if (!post) fail(`no post file with slug "${a.slug}" in src/lib/blog-posts`);

const prompt = [
  `Premium, modern editorial featured image for a healthcare-software blog article titled "${a.title}" (primary keyword: ${a.keyword}).`,
  `Visual concept: ${a.concept}.`,
  "Photorealistic or refined 3D/illustrated style, clean composition, soft cinematic lighting, shallow depth of field, calm teal/blue palette.",
  "Wide landscape composition with the subject centred so it survives a 1.9:1 crop.",
  "STRICT: no text, no letters, no numbers, no watermarks, no logos, no brand marks, no charts or statistics, no UI screenshots with readable content. No identifiable real people.",
].join(" ");

// 1. Get the raw image — from the provider or --input; never from existing assets.
let raw;
if (a.input) {
  raw = await readFile(path.resolve(a.input)).catch((e) => fail(`cannot read --input: ${e.message}`));
} else {
  const key = process.env.OPENAI_API_KEY;
  if (!key) fail("no image provider configured. Set OPENAI_API_KEY (and optionally BLOG_IMAGE_MODEL, default gpt-image-1), or pass --input <generated image>.");
  const model = process.env.BLOG_IMAGE_MODEL ?? "gpt-image-1";
  console.log(`Generating with ${model}…`);
  const res = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ model, prompt, size: "1536x1024", n: 1 }),
  }).catch((e) => fail(`image API request failed: ${e.message}`));
  const body = await res.json().catch(() => ({}));
  if (!res.ok) fail(`image API ${res.status}: ${body?.error?.message ?? "unknown error"}`);
  const item = body?.data?.[0];
  if (item?.b64_json) raw = Buffer.from(item.b64_json, "base64");
  else if (item?.url) raw = Buffer.from(await (await fetch(item.url)).arrayBuffer());
  else fail("image API returned no image");
}

// 2. Optimise to 1200x630 WebP.
let out;
try {
  out = await sharp(raw).resize(OG_WIDTH, OG_HEIGHT, { fit: "cover", position: "attention" }).webp({ quality: 80, effort: 6 }).toBuffer();
} catch (e) { fail(`not a usable image: ${e.message}`); }
const meta = await sharp(out).metadata();
if (meta.width !== OG_WIDTH || meta.height !== OG_HEIGHT) fail(`unexpected output size ${meta.width}x${meta.height}`);

// 3. Uniqueness: exact hash + perceptual hash against registry AND every file any post references.
const hash = sha256(out), perceptual = await dHash(out);
const registry = await readJson(registryPath, { images: {} });
const known = new Map(); // label -> {sha, dhash}
for (const [slug, r] of Object.entries(registry.images)) known.set(`registry:${slug}`, r);
for (const p of posts) {
  if (!p.src || p.slug === a.slug) continue;
  try { const buf = await readFile(publicPath(p.src)); known.set(`post:${p.slug}`, { sha256: sha256(buf), dhash: await dHash(buf) }); } catch { /* missing file is reported by check-blog-images */ }
}
for (const [label, r] of known) {
  if (label === `registry:${a.slug}`) continue;
  if (r.sha256 === hash) fail(`identical to an existing blog image (${label}).`);
  if (r.dhash && hamming(r.dhash, perceptual) <= NEAR_DUPLICATE_DISTANCE) fail(`visually near-identical to an existing blog image (${label}). Choose a different concept.`);
}

// 4. Unique filename, never overwriting.
const file = `${a.slug}-featured-image.webp`;
const src = `/images/blog/${file}`;
const dest = path.join(blogImageDir, file);
if (await access(dest).then(() => true, () => false)) fail(`${src} already exists; refusing to overwrite.`);
const bytes = out.length;
console.log(`OK: ${OG_WIDTH}x${OG_HEIGHT} WebP, ${(bytes / 1024).toFixed(0)} KB, unique (sha256 ${hash.slice(0, 12)}…)`);
if (a["dry-run"]) { console.log("--dry-run: nothing written."); process.exit(0); }

// 5. Write image, registry, and post wiring (image last-in-first-verified).
await mkdir(blogImageDir, { recursive: true });
await writeFile(dest + ".tmp", out); await rename(dest + ".tmp", dest);
registry.images[a.slug] = {
  src, sha256: hash, dhash: perceptual, width: OG_WIDTH, height: OG_HEIGHT, bytes, alt,
  prompt, source: a.input ? "external-input" : "openai-images", generatedAt: new Date().toISOString(),
};
await mkdir(path.dirname(registryPath), { recursive: true });
await writeFile(registryPath, JSON.stringify(registry, null, 2) + "\n");

const text = await readFile(post.file, "utf8");
const block = `coverImage: {\n    src: ${JSON.stringify(src)},\n    alt: ${JSON.stringify(alt)},\n    width: ${OG_WIDTH},\n    height: ${OG_HEIGHT},\n  },`;
const next = text.replace(/coverImage:\s*\{[\s\S]*?\n\s*\},/, block);
if (next === text && !text.includes(src)) fail(`could not locate the coverImage block in ${path.relative(root, post.file)}; add it manually: ${block}`);
await writeFile(post.file, next);
console.log(`Saved ${path.relative(root, dest)}\nUpdated registry and ${path.relative(root, post.file)} (coverImage + alt; Open Graph/Twitter/JSON-LD read coverImage.src).\nNext: npm run check:blog-images`);
