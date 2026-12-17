# Color Systems, Optical Typography, Scaling & RTL Design Rules

## 1. Curated Studio Color Directions (12 Reference Archetypes)

> **Reference Archetypes, Not a Rigid Menu:** These 12 palettes are studio reference directions — **not** a closed list. The AI uses them as inspiration/discipline benchmarks and **synthesizes a bespoke brand palette on demand** whenever a project calls for its own color world (always keeping semantic tokens, >= 4.5:1 contrast, and single-accent discipline), or directly applies custom brand colors provided by the user (e.g., in Manual Step D).

Always implement colors as semantic CSS custom properties (`--bg`, `--surface`, `--ink`, `--muted`, `--accent`, `--on-accent`, `--line`). Support block-level mood shifts via `data-theme="..."` remapping instead of duplicating component styles.

| Direction | Core Palette | Best For | Key Discipline |
|---|---|---|---|
| **Hardware Precision Dark Studio** | `#000000` bg · `#F3F2F0` ink · `#E67E22` / `#D9561C` ember accent | Hardware, industrial tech, audio, wearables | Pure black studio ground lets 3D highlights pop; reserve accent for hero focal controls only |
| **Black + Single High-Drama Accent** | `#070404` ink · `#0F0807` deep · `#F6DDD6` warm white · `#E3432F` vermilion | Luxury experiences, astronomy, editorial campaigns | Readable text on dark is always warm white — never dim red/accent |
| **Museum Chiaroscuro** | `#0F0B08` ink · `#FBF3E4` paper · `#8C201C` gallery red · `#C9A259` gilt | Culture, art, cinema, storytelling | Use a signature accent/gradient surgically (e.g., once on chapter progress) |
| **Optical / Clinical Minimalism** | `#FAFAFA` bg · `#1F2022` ink · `#A4A4A4` muted · `#61A6F6` blue · `#D8FDFF` cyan glow | Med-tech, optics, biotech, precision SaaS | Generous whitespace + hairline borders + sharp single optical accent |
| **Playful Tactile Editorial** | `#FFF4DA` cream · `#FFFBF0` paper · `#23120B` ink · `#E8371E` tomato · `#FFC93C` yellow · `#1E8E4E` basil | Food, consumer brands, playful commerce | Remap blocks cleanly via `data-theme="tomato"` / `data-theme="yellow"` |
| **Glacial Frost & Atmospheric Sky** | `#02060B` night · `#609ACA` frost OR `#C8E6FF → #3085D2` sky · `#FFFFFF` · `#D0F24B` lime CTA | AI systems, data platforms, climate/nature tech | Pair atmospheric full-bleed visuals with frosted glass surfaces |
| **Dark Futuristic** | `#0A101F` deep navy · `#1E293B` charcoal · `#94A3B8` metallic · `#BAE6FD` ice blue | Developer tools, aerospace, robotics | Controlled specular contrast, avoid rainbow neon clutter |
| **Bauhaus / Swiss Editorial** | `#FFFFFF` white · `#111111` black · `#DC2626` signal red · `#EAB308` yellow · `#2563EB` cobalt | Architecture, design studios, modular tools | Strict grid discipline + oversized high-contrast type |
| **Organic Earth / Botanical** | `#F5F0E6` linen · `#EAE2D3` clay · `#23261F` olive ink · `#4F6342` moss · `#B86B43` terracotta | Specialty coffee, perfumery, organic fashion, interiors | Tactile matte neutrals with warm botanical ink; zero neon or glossy plastic |
| **Warm Luxury Editorial** | `#FAF6EF` warm ivory · `#181615` charcoal · `#6E655D` taupe · `#B89352` matte gold | Watches, jewelry, boutique hotels, luxury real estate | Generous negative space + restrained matte gold accents and hairline rules |
| **Brutalist Monochrome + Acid** | `#F2F2F0` concrete · `#0D0D0D` pitch black · `#737373` steel · `#C6FF00` / `#FF4D00` acid | Creative studios, music, streetwear, art direction | Raw structural grid + stark monochrome contrast punctured by one sharp acid hit |
| **Clean Light Fintech / Health** | `#F8FAFB` crisp white · `#0F1B1D` deep ink · `#5F7175` slate · `#0D9468` emerald / `#1D4ED8` cobalt | Modern fintech, digital health, clinics, enterprise SaaS | Ultra-legible tabular numerals, crisp surfaces, calm trust-first single accent |

### Adaptive Radial Contrast Scrim (Over Bright Media / Shaders / Video)
When typography sits over dynamic video, snow, smoke, or bright 3D highlights, guarantee >= 4.5:1 contrast without muddying the whole frame:
```css
.overlay-text {
  position: relative;
  isolation: isolate;
}
.overlay-text::before {
  content: "";
  position: absolute;
  inset: -60px -90px;
  z-index: -1;
  pointer-events: none;
  background: radial-gradient(
    closest-side,
    rgba(15, 11, 8, var(--scrim, 0.55)),
    rgba(15, 11, 8, calc(var(--scrim, 0.55) * 0.8)) 48%,
    rgba(15, 11, 8, 0)
  );
}
```
Tune `--scrim` per scene (e.g., `0.7`–`0.85` over bright frames).

---

## 2. Optical Typography Craft

### Variable Width-Axis Calibration (`font-stretch`)
Variable fonts with a `wdth` axis (e.g., Instrument Sans `75..100`, Bricolage Grotesque `75..100`, Archivo `62..125`) let you tune optical density and exact line breaks:
- Tight editorial posters: `font-stretch: 75%`
- Neutral optical polish (SF Pro-like rhythm): `font-stretch: 90%–95%`
- Wide cinematic capitals: `font-stretch: 125%`

### Optical Metric Text Trimming (`text-box: trim-both`)
Eliminate invisible half-leading above cap-height and below baseline so display headlines and large counters align geometrically to design grids:
```css
.trim {
  display: block; /* text-box applies to block containers, not flex containers */
  line-height: var(--lh);
  text-box: trim-both cap alphabetic;
}
@supports not (text-box: trim-both cap alphabetic) {
  .trim {
    margin-top: calc(((var(--d) - var(--a)) / 2 + var(--cap)) * 1em - var(--lh) / 2);
    margin-bottom: calc((var(--a) - var(--d)) / 2 * 1em - var(--lh) / 2);
  }
}
/* Example metrics: .sans { --a: 0.97; --d: 0.25; --cap: 0.72 } */
```

### Font Loading & Tracking Hygiene
- **Never trust `document.fonts.ready` alone** — it can resolve before lazy `@font-face` rules start fetching. Explicitly await every required weight/style:
  ```ts
  await Promise.all([
    document.fonts.load('400 1em "Instrument Sans"'),
    document.fonts.load('italic 400 1em "Instrument Serif"'),
  ]);
  ```
- Prefer self-hosted WOFF2 (`@fontsource-variable` or local `/fonts/` + `<link rel="preload" as="font" type="font/woff2" crossorigin>`) to eliminate third-party latency and font flicker.
- Always set `letter-spacing` on the exact element that sets `font-size` (inherited `em` values compute at the parent's `font-size`).
- Use `font-variant-numeric: tabular-nums` on every counter, timer, price, clock, and odometer.

---

## 3. Proportional Scaling & Mobile Viewport Stability

### Option A — Design-Pixel Unit (`--u`) + Hidden JS Probe
Ideal when DOM, SVG, and Canvas must align to a 1440×900 desktop / 415 phone grid:
```css
:root { --u: min(100vw / 1440, 100svh / 760); }
@media (max-width: 1023px) { :root { --u: min(100vw / 415, 100svh / 760); } }
```
- Write layout dimensions as `calc(N * var(--u))`.
- Keep 1px borders, pill radii (`999px`), and blur radii in CSS pixels.
- Read `--u` accurately in JS via a hidden probe `<div style="position:absolute;width:calc(100 * var(--u));height:0;visibility:hidden">` using `probe.getBoundingClientRect().width / 100` (never `offsetWidth`, which rounds to integers).

### Option B — Tiered `rem` Scaling
Ideal for editorial sites across 4 breakpoints (`1440` desktop, `834` tablet, `550` large phone, `390` phone):
```css
:root {
  --size-unit: 16;
  --size-container-ideal: 1440;
  --size-container-min: 992px;
  --size-container-max: 1920px;
  --size-container: clamp(var(--size-container-min), 100vw, var(--size-container-max));
  --size-font: calc(var(--size-container) / (var(--size-container-ideal) / var(--size-unit)));
}
html { font-size: var(--size-font); }
```
Enforce readable minimums on body/caption sizes with `max(14px, 1rem)` and `max(12px, 0.875rem)`.

### Mobile Browser-Bar Stability (`100lvh` + `--lift`)
On mobile browsers, collapsing address bars fire `resize` and jump full-screen canvases. Stabilize the stage and lift bottom UI gracefully:
```css
@supports (height: 100lvh) {
  .stage { bottom: auto; height: 100lvh; --lift: calc(100lvh - 100dvh); }
  .bottom-ui { bottom: calc(24px + var(--lift, 0px)); }
}
```

---

## 4. Studio-Grade RTL & Persian Experiential Design Rules

When building Persian/Arabic (`dir="rtl"`) high-craft websites, apply these visual and motion rules strictly:

1. **NEVER Split Persian Words into Per-Character `<span>`s:** Persian/Arabic is a cursive joining script. Wrapping each character in an inline-block span breaks letter connections (`س ل ا م` instead of `سلام`). Always split Persian text reveals **word-by-word** or **line-by-line**, or use clip-path / mask sweeps across whole lines.
2. **NEVER Add Positive or Negative `letter-spacing` on Persian Text:** Always keep `letter-spacing: 0` on Persian script (tracking creates visible gaps or collisions between connected glyphs). Reserve tracking strictly for Latin/numeric labels.
3. **Generous Persian Line Heights:** Persian diacritics, dots, and ascenders/descenders need taller leading than Latin capitals:
   - Display headlines: `line-height: 1.15–1.35` (never Latin `0.8–0.9`!)
   - Body copy: `line-height: 1.65–1.9`
4. **High-Craft Persian Variable Fonts:** Use modern variable Persian typefaces (e.g., **Vazirmatn**, **Peyda**, **Estedad**, **IRANYekanX**, **Yekan Bakh**) with proper `font-feature-settings` and `tabular-nums` for prices, counters, and odometers.
5. **Logical CSS Properties Everywhere:** Use `inset-inline-start` / `inset-inline-end`, `margin-inline`, `padding-inline`, `border-inline-start`, and `text-align: start` so layouts work cleanly in both LTR and RTL.
6. **Directional Motion Mirroring:**
   - **Mirror:** Horizontal slide transitions, marquee & `<textPath>` reading direction, horizontal scroll storytelling, carousel drag/arrow directions, progress bar `transform-origin` (`right center` in RTL), directional icons (`→` forward becomes `←`), and asymmetric 3D camera lateral entrances.
   - **Do NOT mirror:** Vertical scroll, gravity/bounce physics, radial/circular wipes, zoom in/out, and physical rotations (clocks, wheels, knobs).
