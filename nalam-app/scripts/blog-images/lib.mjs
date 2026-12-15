// Shared helpers for the blog featured-image workflow.
import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

export const root = path.resolve(import.meta.dirname, "../..");
export const postsDir = path.join(root, "src/lib/blog-posts");
export const blogImageDir = path.join(root, "public/images/blog");
export const registryPath = path.join(root, "src/data/blog-image-registry.json");
export const legacyPath = path.join(root, "scripts/blog-images/legacy-shared-images.json");

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;
/** Max Hamming distance (of 64 bits) at which two images count as the same picture. */
export const NEAR_DUPLICATE_DISTANCE = 3;

export const sha256 = (buf) => createHash("sha256").update(buf).digest("hex");

/** 64-bit difference hash; survives re-encoding, resizing and small edits. */
export async function dHash(input) {
  const { data } = await sharp(input).greyscale().resize(9, 8, { fit: "fill" }).raw().toBuffer({ resolveWithObject: true });
  let bits = "";
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) bits += data[y * 9 + x] > data[y * 9 + x + 1] ? "1" : "0";
  return BigInt("0b" + bits).toString(16).padStart(16, "0");
}
export function hamming(a, b) {
  let x = BigInt("0x" + a) ^ BigInt("0x" + b), n = 0;
  while (x) { n += Number(x & 1n); x >>= 1n; }
  return n;
}

export async function readJson(file, fallback) {
  try { return JSON.parse(await readFile(file, "utf8")); } catch (e) { if (e.code === "ENOENT") return fallback; throw e; }
}

/** Extracts slug + coverImage of every post file (same regex-level parsing as the other repo guards). */
export async function readPosts() {
  const posts = [];
  for (const f of (await readdir(postsDir)).filter((n) => n.endsWith(".ts")).sort()) {
    const text = await readFile(path.join(postsDir, f), "utf8");
    const slug = text.match(/^\s*slug:\s*"([^"]+)"/m)?.[1];
    const cover = text.match(/coverImage:\s*\{([\s\S]*?)\n\s*\},/);
    const field = (k) => cover?.[1].match(new RegExp(`${k}:\\s*(?:"((?:[^"\\\\]|\\\\.)*)"|(\\d+))`));
    posts.push({
      file: path.join(postsDir, f), slug,
      src: field("src")?.[1], alt: field("alt")?.[1],
      width: Number(field("width")?.[2]), height: Number(field("height")?.[2]),
    });
  }
  return posts;
}

export const publicPath = (src) => path.join(root, "public", src);
