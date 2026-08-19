# marxvim.com

Landing page for Marxvim, built from the `Marxvim Landing.dc.html` Claude Design source.

**Stack:** [Astro](https://astro.build) (static output) + [Bun](https://bun.sh) + [three.js](https://threejs.org).
Astro was chosen over Next/Nuxt because the page has no interactive UI — it ships **zero framework
JavaScript**; the only script is the WebGL background.

## Develop

```bash
bun install
bun run dev      # http://localhost:4321
bun run build    # astro check + static build into dist/
bun run preview  # serve dist/ locally
```

## Deploy (Vercel)

Static output, no adapter required. `vercel.json` pins Bun for install/build and sets
immutable caching for hashed assets.

```bash
vercel        # preview deployment
vercel --prod # production
```

Or connect the repo in the Vercel dashboard — the framework is auto-detected.

## Structure

```
src/
  pages/index.astro        the three sections (hero / work / links) + page styles
  layouts/Layout.astro     document shell, meta, canonical, Open Graph
  components/
    Lattice.astro          background mount point, vignette, deferred loader
    SiteHeader.astro       fixed masthead
  scripts/lattice.ts       the <marx-lattice> custom element (three.js)
  styles/global.css        design tokens, resets, self-hosted IBM Plex Mono
```

## Notes on the background

`src/scripts/lattice.ts` is the design's `lattice.js`, ported to TypeScript with production
guards added. Visual parameters (grid size, spacing, spread, colours, camera) are unchanged.

- three.js is ~129 kB gzipped, so it is **dynamically imported on idle** and never blocks first
  paint. Clients sending `Save-Data` skip it entirely.
- `prefers-reduced-motion: reduce` renders the lattice as a still image that tracks scroll
  position, instead of animating drift and spin.
- The render loop pauses while the tab is hidden, and all GPU resources are disposed when the
  element is removed.
- Easing is frame-rate independent, so the scroll response matches on 60 Hz and 120 Hz displays.
- If WebGL is unavailable the element stays empty; the page is fully readable without it.
