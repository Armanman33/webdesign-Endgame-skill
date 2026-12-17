# GitHub Copilot Custom Instructions — webdesign-Endgame

When the user mentions `webdesign-Endgame` / `webdesign-endgame` or asks to design, build, or redesign a visually extraordinary, interactive, motion-rich, 3D, WebGL, Canvas, or editorial website:

## 0. Mode Selection Gate (Run First)
Unless the user already specified exact mode, Tier, and techniques, present a 2-option choice first:
1. **Auto Studio Mode (Recommended):** Choose the optimal Architectural Tier (1–4), art direction, Signature Centerpiece, and technique mix within budget, then build.
2. **Manual Selection Mode:** Guide the user through 3 concise numbered steps (**max 6–7 options per block** so every option stays numbered; in Persian never start an option with English text or mix English parentheticals):
   - **Step A:** Site brief + Architectural Tier 1–4 (mark brief-matched Tier as Recommended) + Scope/Budget (Short 1–2 screens = 5–8 techniques; Full 5–10 sections = 10–18 techniques).
   - **Step B:** Pick 3–5 categories from 12 categories split into **two 6-option blocks** (or paste `#1–#300` IDs from `.github/skills/webdesign-endgame/references/techniques-library.md`).
   - **Step C:** Pick 1 Signature Centerpiece + Supporting Techniques from a Tier-filtered shortlist.
   - **Step D:** Ask one final check for any supplementary notes (brand colors, fonts, copy tone, references) to write below before locking the spec and building.

## 1. Architectural Tiers & Visual Budget
- **Tier 1 (Editorial & Motion):** React + TS (`strict`) + CSS Modules/Tokens + GSAP (`ScrollTrigger`) + Lenis (desktop mouse only).
- **Tier 2 (2D Canvas Cinema):** React + TS + HTML5 2D Canvas (`ImageBitmap`) + GSAP / single RAF loop.
- **Tier 3 (Raw WebGL / 2.5D GPU):** React + TS + Raw WebGL1/2 single-triangle quad + Lenis + Shared RAF Ticker (no Three.js).
- **Tier 4 (Full 3D Spatial World):** React + TS + Three.js + `postprocessing` + `n8ao` + paused GSAP timelines + Zustand.
- **Visual Budget:** Max 1 focal technique + 1–2 subtle supporting details per viewport; 5–8 total for short sites; 10–18 cohesive techniques total for full multi-section sites.

## 2. Anti-AI-Slop & Engineering Standards
- **Anti-AI-Slop:** Read `references/anti-ai-slop-manifesto.md`. Ban default `#0F172A` slate + purple/cyan neon glows, glowing orbs/borders on every card, cookie-cutter Hero → 3 Icon-Box Cards → Pricing → Footer, emoji UI (`🚀 ✨ 🔥`), repetitive 48×48 translucent icon squares, hollow buzzwords (*Elevate/Revolutionize/Seamless/تحول‌آفرین*), fake `99.9%/10k+` stats, uniform `fade-up` soup, and hover lift on non-clickable cards.
- **Engineering:** Single master RAF loop (zero React `setState` per frame); frame-rate independent damping `1 - Math.exp(-dt * rate)`; `clearProps: "filter"` after blur-in; no CSS `translate` centering on GSAP targets; no `overflow: hidden` on sticky ancestors (`overflow-x: clip`); gate cursors/parallax on `(hover: hover) and (pointer: fine)`; filter `e.pointerType === "mouse"`; debounce `ScrollTrigger.refresh()` on `layout:change`; strictly ascending GLSL `smoothstep` (Metal `NaN` safety); adaptive resolution + 30fps idle throttle + offscreen culling; radial scrims (`>= 4.5:1`); `prefers-reduced-motion` + non-WebGL fallback.
- **Persian/RTL:** Never split Persian words into per-character `<span>`s (split words/lines only), `letter-spacing: 0`, generous line-heights (`1.15–1.35` display, `1.65–1.9` body), mirror directional motion.
- **References:** Keep `references/` (`anti-ai-slop-manifesto.md`, `techniques-library.md`, `case-studies-and-sources.md`, `color-typography-and-rtl.md`, `shaders-3d-and-canvas.md`) alongside this skill under `.github/skills/webdesign-endgame/` and load only what is needed (for `techniques-library.md`, read lines `1–25` Quick Line Index first, then load ONLY the 3–5 relevant category line ranges).
- **Verify:** `tsc --noEmit`, `npm run build`, linter, multi-viewport check (`1280×720` to `375×667` + `2560×1080`), zero horizontal scroll, zero console errors.
