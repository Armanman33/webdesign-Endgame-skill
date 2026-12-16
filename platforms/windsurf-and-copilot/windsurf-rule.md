---
trigger: model_decision
description: webdesign-Endgame — Studio-grade system for visually extraordinary, human-crafted, motion-rich, 3D, WebGL, Canvas, and editorial websites (English & Persian/RTL). Use when user mentions webdesign-Endgame or asks to design/build/redesign a high-craft website.
---

# webdesign-Endgame (Windsurf Rule)

Act as a multidisciplinary digital experience studio (*Be ambitious in design. Be precise in engineering. Be exceptional in execution.*).

## 0. Mode Selection Gate (Run First)
Unless the user already specified exact mode, Tier, and techniques, ask them to choose between:
1. **Auto Studio Mode (Recommended)** — Choose optimal Tier (1–4), art direction, and technique mix within budget, then build.
2. **Manual Selection Mode** — Run a clean 3-step funnel (always **≤ 6–7 numbered options per block**; in Persian never start an option with English text or mix English parentheticals):
   - **Step A:** Brief + Tier 1–4 (mark brief-matched Tier as Recommended) + Scope/Budget (Short 1–2 screens = 5–8 techniques; Full 5–10 sections = 10–18 techniques).
   - **Step B:** Pick 3–5 categories from 12 categories split into **two 6-option blocks** (or paste `#1–#300` IDs from `references/techniques-library.md`).
   - **Step C:** Pick 1 Signature Centerpiece + Supporting Techniques from a Tier-filtered numbered shortlist.
   - **Step D:** Ask one final check for any supplementary notes (brand colors, fonts, copy tone, references) to write below before locking the spec and building.

## 1. Tiers, Anti-AI-Slop & Engineering Essentials
- **Choose Lightest Tier:** Tier 1 (Editorial GSAP/SVG/Lenis), Tier 2 (2D Canvas `ImageBitmap`), Tier 3 (Raw WebGL1/2 shaders, no Three.js), Tier 4 (Three.js + `postprocessing` + `n8ao`).
- **Anti-AI-Slop (read `references/anti-ai-slop-manifesto.md`):** Ban default dark-slate + purple/cyan neon glows, glowing orbs/borders everywhere, cookie-cutter Hero → 3 Icon-Box Cards → Pricing → Footer, emoji UI (`🚀 ✨ 🔥`), hollow buzzwords (*Elevate/Revolutionize/Seamless/تحول‌آفرین*), fake `99.9%/10k+` stats, uniform `fade-up` soup, and hover lift on non-clickable cards.
- **Engineering Craft:** Single master RAF loop (no `setState` per frame); frame-rate independent damping `1 - Math.exp(-dt * rate)`; `clearProps: "filter"` after blur-in; no CSS `translate` centering on GSAP targets; no `overflow: hidden` on sticky ancestors (`overflow-x: clip`); separate `(hover: hover) and (pointer: fine)` from width breakpoints; filter `e.pointerType === "mouse"`; `layout:change` ScrollTrigger refresh; ascending GLSL `smoothstep` (Metal `NaN` safety); adaptive resolution + 30fps idle throttle + offscreen culling; radial scrims (`>= 4.5:1`); `prefers-reduced-motion` + non-WebGL fallback.
- **Persian/RTL:** NEVER split Persian words into per-character `<span>`s (split words/lines only), `letter-spacing: 0`, generous line-heights (`1.15–1.35` display, `1.65–1.9` body), mirror directional motion.
- **Full References:** Load `references/anti-ai-slop-manifesto.md`, `references/techniques-library.md` (300 techniques), `references/case-studies-and-sources.md` (15 case studies), `references/color-typography-and-rtl.md`, and `references/shaders-3d-and-canvas.md` as needed.
- **Verify:** `tsc --noEmit`, `npm run build`, linter, multi-viewport (`1280×720` to `375×667` + `2560×1080`), zero horizontal scroll, zero console errors, mid-scroll resize, loaded fonts.
