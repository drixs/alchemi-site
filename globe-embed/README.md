# Alchemi Globe

Spinning 3D globes rendering the Alchemi world map (Figma "2026 - Alchemi Site Refresh") as vanilla-JS WebGL components. No dependencies, no Three.js/COBE — a single fragment shader ray-casts the sphere and samples the flat map texture directly. Two variants sharing the same engine and texture:

- **`globe-base.js`** — light, solid-fill continents (Figma nodes 146-9772 / 146-7249). Global `AlchemiGlobe`.
- **`globe-lines.js`** — dot-matrix sphere + animated connection arcs ("Globe with Overlaying Lines", node 347-10385). Dots come from the same texture used as a land mask, halftone-style: per-dot size hash + coastline shrink (land-coverage sampling), matching the Figma dot texture. Larger hub markers sit at arc endpoints. Arcs are a 2D-canvas overlay with a flowing "comet" dash (reference: react-globe.gl airline-routes example). Global `AlchemiGlobeLines`. Chosen over globe.gl (~506 KB gzip incl. three.js) to stay embeddable: this whole variant is ~9.4 KB minified.
- The overlaying arcs rotate through the Alchemi greens `#D0DD27`, `#00A095`, and `#9CB92D`. Active trails transition linearly between those colors with a restrained bloom. `theme: 'dark' | 'light'` switches the sphere/background tone (`#232626` vs `#F5F7F9`) and tunes glow intensity; runtime switch via `setTheme()`. The demo (`index-lines.html`) has a page toggle button and accepts `?theme=dark`.

Both variants default to **tilt −0.8 rad / phi 4.75** — pose fitted against the Figma globe render by land-mask grid search. Only phi auto-spins; drag rotates freely on both axes (horizontal → longitude, vertical → latitude, tilt clamped ±1.5 rad), with inertia. Auto-spin pauses while dragging and eases back in ~2 s after release (user-confirmed default).

## Files

- `globe-base.js` / `globe-lines.js` — sources. `dist/*.min.js` — minified (~5.5 KB / ~8.8 KB).
- `assets/map-texture-2k.png` — 2048×1024 map texture (~150 KB), shared by both variants. `map-texture.png` is the 4096×2048 variant if a sharper texture is ever needed.
- `dist/webflow-embed.html` (~6.2 K chars) / `dist/webflow-embed-lines.html` (~9.9 K chars — right at the 10 K Embed limit; the build post-processes the minified JS by stripping GLSL whitespace inside string literals, since esbuild can't. If it outgrows the limit, move the script to page-level footer code instead) — ready-to-paste Webflow Embed snippets.
- `index.html` / `index-lines.html` — local demos (`python3 -m http.server` in this folder; texture load needs http, not file://).
- `assets/world-map-light.svg` — recolored flat map (build input). `world-map.svg` — raw Figma export. `globe-ref.svg` / `globe-lines-ref.png` — Figma renders kept as visual references.

## Projection (important if regenerating)

The Figma flat map is **Gall stereographic**, not equirectangular:

- x → longitude, linear: 1548 px = 360°, left edge = 170°W
- y → `y = 497.5 − 537·tan(lat/2)` (in the original 1548×816 space)

The shader inverts this mapping at render time, so the texture is the flat map as-is — **do not** reproject it to equirectangular; constants live in the `MAP_*` defines in `globe.js`.

## Rebuilding the texture

1. Re-export node `146:7250` ("world divided") as SVG from Figma.
2. Recolor: strip background rects, remove `opacity="0.2"`/`fill-opacity="0.2"` from country paths, set fills `#CCE3E1`, strokes `#007468`, lakes/ocean `#F5F7F9` (see git history of `world-map-light.svg`).
3. Rasterize `assets/raster.html` at 4096×2048 with headless Chrome, then
   `magick out.png -resize 2048x1024 -colors 64 -dither None png8:map-texture-2k.png`.

## Usage

```html
<div id="globe" style="width:100%;max-width:640px;aspect-ratio:1"></div>
<script src="globe-base.min.js"></script>
<script>
  AlchemiGlobe(document.getElementById('globe'), {
    texture: 'map-texture-2k.png', // required
    speed: 0.15,                   // rad/s auto-rotation (~42 s/rev)
    tilt: -0.8,                    // axial tilt, radians (static; matches Figma pose)
    phi: 4.75                      // start rotation (Americas facing)
  });
</script>
```

`AlchemiGlobeLines` takes the same options plus `theme` (`'dark'` default / `'light'`), `dotStep` (dot pitch in radians, default 0.024), `maxDpr` (render-density cap, default 1.5 for Webflow performance), and `arcs` — an array of `[from, to]` pairs, each a city key (`manila, sf, ny, london, dubai, singapore, tokyo, sydney, frankfurt, saopaulo, nairobi, toronto`) or a raw `[lat, lon]` array. Default set is a Manila-centric network (the Figma frame shows abstract sweeps, no explicit routes). Returns `{ destroy, setSpeed, setTheme }`.

Note: the texture must be served with CORS headers (WebGL requirement). Webflow's asset CDN and any real host do this; a bare `python3 -m http.server` works same-origin only — don't load the demo from `file://`.

Returns `{ destroy(), setSpeed(s) }`. Built-in: devicePixelRatio rendering (capped 2×), ResizeObserver responsive sizing, IntersectionObserver pause when offscreen, `prefers-reduced-motion` (spin stops, drag still works), drag-to-rotate with inertia. Canvas is transparent outside the sphere.

## Webflow

Use an **Embed element** (recommended), not page-level custom code:

- Embed elements render **inline in the page DOM — not an iframe** — so the canvas sizes to its parent and participates in Webflow layout. Drop the Embed where the globe belongs, give its parent the width you want.
- `dist/webflow-embed.html` fits the 10,000-char Embed limit with the whole runtime inlined — no external JS hosting needed.
- The texture PNG cannot be inlined (too big): upload `map-texture-2k.png` to **Webflow Assets** (images are allowed), copy the `…website-files.com` CDN URL, replace `TEXTURE_URL` in the snippet. Webflow's asset CDN serves proper CORS headers, so the WebGL texture load works.
- Nothing renders inside the Designer canvas (scripts don't run there) — check in Preview/published site.
