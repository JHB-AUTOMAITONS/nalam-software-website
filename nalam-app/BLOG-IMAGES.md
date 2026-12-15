# Blog featured images — one unique AI image per post

Every new blog post must have its own AI-generated featured image. Never point `coverImage` at an existing file, a `/images/solutions/*` stock image, or a renamed copy.

## Publishing workflow (run for every new post)

1. Pick a visual concept specific to the article's subject (not a generic "hospital" shot).
2. Generate, optimise, register and wire the image in one command:
   ```bash
   OPENAI_API_KEY=... npm run blog:image -- \
     --slug <post-slug> --title "<H1>" --keyword "<primary keyword>" \
     --concept "<specific visual concept>" --alt "<descriptive alt text>"
   ```
   Optional: `--input <file>` to use an image generated elsewhere, `--dry-run` to run all checks only. `BLOG_IMAGE_MODEL` overrides the default `gpt-image-1`.
3. The script outputs a 1200×630 WebP (`public/images/blog/<slug>-featured-image.webp`), records it in `src/data/blog-image-registry.json` (sha256, perceptual hash, prompt, alt), and rewrites the post's `coverImage` (src, alt, width, height). Open Graph, Twitter card and Article JSON-LD already read `coverImage.src`.
4. `npm run check:blog-images` (also run automatically by `npm run build` and `npm run build:hostinger`) must pass.
5. Verify in the browser that `/blog/<slug>` shows the new image and `og:image` points to it.

## Guarantees

- Exact (sha256) and visual (perceptual-hash) duplicates of any existing blog image are rejected.
- If generation, optimisation, upload or the uniqueness check fails, nothing is written and the script exits 1. There is no fallback image: **do not publish** until fixed.
- The build fails if a non-grandfathered post has a missing, shared, duplicated, wrong-size, non-WebP or unregistered image.

## Legacy posts

`scripts/blog-images/legacy-shared-images.json` lists older posts still on shared stock images. They only warn. Run the generator for one to give it a unique image, then remove its slug from that list. Never add new slugs.
