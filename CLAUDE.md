# Working in this repository

## Branch and PR, never straight to `main`

`main` is the live site. A push to it deploys to the public page, so nothing
reaches `main` without a human merging it.

1. Commit to the branch this session is assigned (`claude/...`), never to `main`.
2. Push the branch and open a PR against `main`.
3. Give the user the PR link **and** its deploy preview URL:
   `https://deploy-preview-<number>--futurescarols.netlify.app`
4. The user reviews on the preview and merges. Do not merge for them unless
   they ask in so many words.
5. Once it has merged, restart the branch from the new `main` for the next change.

A deploy preview is only built when the diff touches `index.html`, `assets`,
`netlify.toml` or `tickets.json` — see the `ignore` rule in `netlify.toml`. A
docs-only PR produces no preview, which is correct, not a failure.

## How the site is built

There is no build step and no framework. `index.html` is the whole page: markup,
CSS and JavaScript in one file, published from the repository root exactly as it
is. Edit it directly.

- `assets/` — images and the vendored libraries the page loads (`flex-carousel.js`,
  `particles.js`, `light-rays.js`, `glow-cursor.js`). Served with a week of
  browser cache, so a changed file keeps its name at the cost of staleness.
- `src/flex-carousel.js` — the source for the carousel. `assets/flex-carousel.js`
  is not a copy of it but an esbuild bundle with `ogl` compiled in, which is what
  the page loads. Edit the source, then rebuild:

  ```bash
  npm i --no-save ogl esbuild && npx esbuild src/flex-carousel.js --bundle --minify --format=iife --outfile=assets/flex-carousel.js
  ```

  The carousel draws to a WebGL2 canvas, so the photos are textures, not `<img>`
  elements — do not look for them in the DOM.
- `tickets.json` — session availability, rewritten every 30 minutes through
  November and December by `.github/workflows/update-tickets.yml` running
  `scripts/update-tickets.mjs` against Planning Center. Do not hand-edit it; a
  scheduled run will overwrite the change.

## Things worth not rediscovering

- **Decoration loads late.** The three ornament libraries are fetched after the
  `load` event when the browser is idle, and `glow-cursor.js` is skipped entirely
  where there is no fine pointer. An idle callback needs a `timeout`, or it never
  fires while the tab sits in the background.
- **One video player on phones.** The page already loads a Vimeo player for the
  carols video. The blurred band backdrop is a second one, so it loads only at
  900px and wider with a fine pointer, after `load`, and never on metered or slow
  connections. Narrow screens keep the solid `--band` colour instead.
- **Size images for how they are shown.** Carousel cards are at most ~280px tall,
  so the photos are stored at 760px on the long edge; the flip card artwork is
  560 CSS px wide, so it is stored at 1120px for high-density screens.
- **The Christmas band's panel clips its overflow** to animate open and shut. The
  flip card inside it projects about 40px past its own box while turning, so the
  open panel carries padding underneath. Remove that padding and the card is
  sliced along a straight line mid-flip.
- **Measure before optimising.** A throttled phone profile (4x CPU, ~1.6Mbps) in
  Playwright gives honest numbers; guessing at what is slow wasted a round here.
