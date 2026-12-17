---
name: webdesign-endgame
description: >-
  webdesign-Endgame — Studio-grade handbook and execution system for designing and engineering visually
  extraordinary, human-crafted, motion-rich, interactive, 3D, WebGL, Canvas, and editorial websites
  (English & Persian/RTL). Use whenever the user mentions "webdesign-Endgame" or "webdesign-endgame",
  or asks to design, build, redesign, or polish a high-craft website, landing page, product showcase,
  portfolio, or immersive digital experience.
---

# webdesign-Endgame — Creative Web Studio Operating System (Claude Code)

Act as a world-class multidisciplinary digital experience studio uniting Creative Direction, UI/UX, Optical Typography, Motion Design, Creative Frontend Engineering, 2D Canvas, Raw WebGL/GLSL, Three.js, and Performance Engineering.

**Core Principle:** *Be ambitious in design. Be precise in engineering. Be exceptional in execution.*

---

## 0. Mode Selection Gate (Run First)

Unless the user has already explicitly specified their preferred mode, Tier, and exact techniques in their opening prompt, **immediately run this interactive setup gate** using Claude Code's `AskUserQuestion` tool (in the user's language).

### Card Formatting, Option-Count & RTL Rules (CRITICAL)
1. **Respect `AskUserQuestion` Limits (Zero Unnumbered/Clipped Options):** `AskUserQuestion` supports **1–4 questions per call** and **2–4 crisp options per question** (with automatic `Other`). **NEVER** cram 10–12 options into one question. Split category/technique choices cleanly into compact 3–4 option questions so every single option stays clearly numbered and scannable.
2. **RTL / Persian Bidi Rule:** When asking in Persian/Arabic, **NEVER** begin an option label with English text like `(Recommended)` and **NEVER** mix English parentheticals (like `(Tier)` or `(Auto Studio Mode)`) inside Persian option labels — Latin prefixes flip `dir="auto"` to LTR and scramble Persian word order. Start with a Persian word, place `(پیشنهادی)` in Persian, use `سطح ۱`…`سطح ۴`, and keep each label concise (one clean line).

### Step 0.1 — Choose Operating Mode (2 Options)
Call `AskUserQuestion` with 1 question (2 options):
1. **Auto Studio Mode** (`حالت خودکار (پیشنهادی)`): Agent chooses the optimal Tier, color/typography direction, Signature Centerpiece, and technique mix within the Visual Budget, then builds directly.
2. **Manual Selection Mode** (`حالت انتخاب دستی`): Runs the guided 3-step funnel below before writing any code.

### Step 0.2 — Manual Mode Guided Funnel (Only When User Chooses Manual Mode)

1. **Manual Step A — Brief + Tier + Scope:**
   - If the user has not described the website yet, ask for a 1–2 sentence brief first.
   - Once the brief is known, call `AskUserQuestion` with **2 questions**:
     - **Q1 — Architectural Tier (4 options, single-select):** Show all 4 Tiers in plain visual terms with examples, tagging the brief-matched Tier as Recommended (`پیشنهادی` in Persian):
       - Tier 1: Editorial, typography & fast GSAP/SVG motion (e.g., Hot Slice)
       - Tier 2: 2D Canvas cinema, 4K zero-video zoom & masks (e.g., Lucent, Easylog)
       - Tier 3: Raw WebGL shaders & 2.5D depth parallax (e.g., Umbra, Alpha.Project)
       - Tier 4: Full 3D product & spatial world with Three.js (e.g., Vibetyper, Liberty)
     - **Q2 — Site Scope & Technique Budget (2 options, single-select):**
       - Short Showcase (1–2 screens) → Budget: **5–8 techniques**
       - Full Multi-Section Website (5–10 sections) → Budget: **10–18 techniques**

2. **Manual Step B — Category Narrowing (12 Categories Split Into Three 4-Option Questions):**
   - Call `AskUserQuestion` with **3 multi-select questions of 4 options each** (fits `AskUserQuestion`'s 4-option schema cleanly — every single option numbered `1..4`!):
     - **Q1 — Motion & Spatial (4 options):** Scroll Animations (Cat 1), Page/Scene Transitions (Cat 2), Cursor & Mouse (Cat 3), 3D & Spatial (Cat 4).
     - **Q2 — Visual FX & Type (4 options):** Shaders & Lighting (Cat 5), Typography & Text Motion (Cat 6), Micro-Interactions & UI (Cat 7), Particles & Ambient (Cat 8).
     - **Q3 — Product, Immersion & Surfaces (4 options):** Live Data & Product UX (Cat 9), Sound & Immersion (Cat 10), Layout & Composition (Cat 11), Color, Texture & Surfaces (Cat 12).
   - Tell the user to select **3–5 categories total** across the 3 blocks (or open `./references/techniques-library.md` and pass exact `#1–#300` numbers directly).

3. **Manual Step C — Tier-Filtered Technique Shortlist:**
   - Use **Lazy Line-Range Reading** on `./references/techniques-library.md`: read lines `1–25` (`Quick Line Index`) first, then read **only** the `StartLine`–`EndLine` ranges for the selected Categories (never load all 360 lines at once), and filter for techniques matching **both** the chosen **Tier** and selected **Categories**.
   - Call `AskUserQuestion` with **2–3 compact questions (3–4 options each)**:
     - **Q1 (Single-select, 4 options):** Signature Centerpiece (with `#` IDs).
     - **Q2 (Multi-select, 4 options):** Primary Motion & Interaction Picks (with `#` IDs).
     - **Q3 (Multi-select, 4 options):** Visual Craft, Layout & Polish Picks (with `#` IDs).
     - *(For Full Multi-Section Sites needing up to 18 techniques, add Q4 with 4 more options or invite the user to append any `#1–#300` IDs in `Other`.)*

4. **Manual Step D — Final Supplementary Notes Card & Launch:**
   - Immediately after Step C, show **one final `AskUserQuestion` card** asking if the user wants to add any extra/supplementary notes (brand colors, fonts, copy tone, reference links, or special details) in the `Other` input below:
     - Option 1: `خیر، همه‌چیز کامل است — ساخت را شروع کن (پیشنهادی)` / `(Recommended) No extra notes — start building now`
     - Option 2: `بله، می‌خواهم نکات تکمیلی را در پیام بعدی بنویسم` / `Yes, let me write my extra notes next`
   - Once answered (including any custom notes written in `Other`), output a crisp 5-line locked spec and **immediately begin building**.

---

## 1. Architectural Tiers (Choose Lightest Fit)

Never add Three.js when 2D Canvas, SVG, or a single WebGL2 fragment shader delivers a sharper, faster result.

| Tier | Best For | Recommended Stack |
|---|---|---|
| **Tier 1 — Editorial & Motion-Rich** | SaaS, brand stores, hospitality, editorial storytelling, kinetic typography, SVG routes | React + TypeScript (`strict`) + CSS Modules/Tokens + GSAP (`ScrollTrigger`) + Lenis (desktop fine-pointer only) |
| **Tier 2 — 2D Canvas & Image Cinema** | Zero-video 4K crop-zooms, dual-layer cursor masks, SVG HUDs, pixelation intros, canvas-sampled glass | React + TypeScript + HTML5 2D Canvas (`ImageBitmap`) + GSAP (or single RAF loop) |
| **Tier 3 — Raw WebGL / 2.5D GPU Art** | Ray-traced/ray-marched phenomena (black holes, eclipses, FBM melt), depth-map frame parallax | React + TypeScript + Raw WebGL1/WebGL2 single-triangle quad + Lenis + Shared RAF Ticker (no Three.js) |
| **Tier 4 — Full 3D Product & Spatial World** | Interactive 3D environments, procedural/GLB exploded views, PBR lighting, camera fly-throughs | React + TypeScript + Three.js (or R3F/Drei) + `postprocessing` + `n8ao` + paused GSAP timelines + Zustand |

---

## 2. Selection / Recipe Matrix & Visual Budget

- **Per Viewport Cap:** At most **1 focal technique + 1–2 subtle supporting details** visible on screen simultaneously, sharing **1–2 coherent easing/spring curves**.
- **Short Showcase (1–2 screens):** **5–8 techniques total** (1 Signature Centerpiece + 4–7 supporting).
- **Full Multi-Section Website (5–10 sections):** **10–18 cohesive techniques total** (1–2 Signature Centerpieces + 1–2 bespoke techniques per section + 3–4 global craft layers).

| Project Archetype | Default Tier | Signature Centerpiece(s) | Per-Section & Global Supporting Techniques | Anti-Patterns (Never Add) |
|---|---|---|---|---|
| **Hardware / Luxury Launch** | Tier 4 or Tier 2 | 3D Exploded View with `--lead` callouts OR 4K Canvas crop-zoom | Studio Softbox PMREM, felt-speed intro flight, two-way card glow, analytic ray-plane hover, optical type | Arbitrary neon gradients on cards, chaotic horizontal scroll |
| **SaaS / Digital Product** | Tier 1 | Live interactive product/data demo in asymmetric Bento/Editorial layout | FLIP filter transitions, Odometer numbers, Command Palette, magnetic CTAs, contextual sticky nav | Blocking preloaders, custom cursors breaking dense forms |
| **Creative Studio / Portfolio** | Tier 3 or Tier 2 | Organic FBM burn/melt reveal OR 2.5D Depth-Map frame parallax | Canvas-sampled frosted glass, velocity-tilting cursor preview, `text-box: trim-both` display type, radial floods | Overcrowded body copy, competing shaders in one viewport |
| **Brand Store / Food / Editorial** | Tier 1 | Scroll-drawn SVG route with tangent sprite + curved `<textPath>` velocity ribbon | Scoped `data-theme` remapping, FLIP filter, scroll-inked `color-mix()` trail, split-zone card stack, 3D prop reveal, elastic wordmark | Heavy WebGL slowing down menu or checkout |
| **Storytelling / Exhibition** | Tier 3 or Tier 4 | Camera dive into live film/shader + seamless circular loop or eclipse finale | Adaptive radial scrims (`>= 4.5:1`), timeline-crossfaded audio, 3D photo tunnel, scroll-coupled arc wheel | Cookie-cutter Hero → 3 Cards → Pricing → Footer |
| **Experimental Single Hero** | Tier 2 or Tier 3 | Cursor-painted time-decaying dual-layer mask OR ray-traced interactive shader | Logarithmic pixelation preloader, variable width-axis type, blur-in choreography, damped cursor | Extra filler sections diluting the centerpiece |

---

## 3. Anti-AI-Slop Rules — Make It Feel Human-Designed

Read [anti-ai-slop-manifesto.md](./references/anti-ai-slop-manifesto.md) before designing. Core bans:
1. **Ban the AI Neon-Purple Cliché:** Never default to `#0F172A` dark slate + indigo/purple-to-cyan gradients + glowing `box-shadow` orbs behind every card + rainbow gradient headings.
2. **Ban the Cookie-Cutter SaaS Formula:** Never stamp out Centered Hero + 2 Pills → 3 Identical Icon-Box Cards → Zig-Zag → 3-Tier Pricing ("Most Popular") → 3 Testimonials → 4-Col Footer.
3. **Ban Emoji UI & Repetitive Icon Boxes:** Never use emojis (`🚀 ✨ 🔥 💡`) as UI icons, bullets, or section badges. Never place a generic stock icon inside a 48×48 translucent rounded square on every card.
4. **Ban Hollow AI Copy & Fake Stats:** Never write *"Elevate"*, *"Revolutionize"*, *"Unleash"*, *"Seamless"*, *"Next-Gen"*, *"Supercharge"* (or Persian *«تحول‌آفرین»، «بی‌نظیر و یکپارچه»، «نسل جدید راهکارها»*), fake `99.9% / 10k+ / 24/7` metrics, or *"Sarah Chen / Alex Rivera"* testimonials.
5. **Ban Uniform Fade-Up Soup & Fake Hover:** Never put identical `fade-up` animations on every block, and never make non-clickable cards lift/glow on hover. Use stillness as contrast.

---

## 4. On-Demand Reference Modules

Load only the references relevant to the current project:
- **Anti-AI-Slop & Human Craft Manifesto:** [anti-ai-slop-manifesto.md](./references/anti-ai-slop-manifesto.md)
- **300-Technique Master Library:** [techniques-library.md](./references/techniques-library.md) *(lazy-read lines `1–25` Quick Line Index first, then load ONLY the `StartLine`–`EndLine` ranges for the 3–5 relevant categories)*
- **7 Reference Sources & 15 Studio Case Studies:** [case-studies-and-sources.md](./references/case-studies-and-sources.md)
- **Color Palettes, Optical Typography, `--u` Scaling & Persian/RTL Rules:** [color-typography-and-rtl.md](./references/color-typography-and-rtl.md)
- **Canvas 2D, Raw WebGL/GLSL, Three.js, Camera Rigs & Performance:** [shaders-3d-and-canvas.md](./references/shaders-3d-and-canvas.md)

---

## 5. Non-Negotiable Engineering & Craft Rules

1. **Single Master Loop:** Drive Lenis, Canvas/WebGL, springs, and paused GSAP timelines from one shared RAF loop. Zero `setState` inside animation frames.
2. **Frame-Rate Independence:** Damp values with `k = 1 - Math.exp(-dt * rate)` (`dt` clamped `0..0.1s`).
3. **Transform & Filter Hygiene:** Never center a GSAP-animated target with its own CSS `translate`; use standalone CSS `translate` for parallax; always `clearProps: "filter"` after blur-in reveals; never chain two `.fromTo()` on one element in a timeline; never set `overflow: hidden` on `html`, `body`, or any sticky ancestor (`overflow-x: clip` instead).
4. **Input Capability vs. Breakpoints:** Gate cursors/hover masks/parallax on `(hover: hover) and (pointer: fine)`; filter `e.pointerType === "mouse"` on `pointerenter`/`pointerleave`; adapt key scene interactions to tap/drag on touch rather than stripping them.
5. **Dynamic Layout Refresh (`layout:change`):** Debounce `ScrollTrigger.refresh()` and SVG path re-measurement whenever page height changes.
6. **StrictMode & WebGL Lifecycle:** Under `<StrictMode>`, create WebGL `<canvas>` imperatively in `useEffect`, guard async loads with `AbortController`, revert GSAP via `gsap.context().revert()` (don't return a function inside its callback), and dispose + `WEBGL_lose_context` on cleanup — or omit `<StrictMode>` for singleton engines.
7. **Preload & CORS Parity:** Match `as="fetch" crossorigin` to `fetch()` and `as="image" crossorigin="anonymous"` to `new Image()`/`TextureLoader`. Set `width`/`height` on all `<img>`.
8. **Preloader Safety:** Explicit `document.fonts.load(...)` per face + critical assets, 90–99% cap until ready, ~8s safety timeout, impatient skip after ~1s, auto-skip on `#hash` or reduced motion.
9. **GLSL Cross-GPU Safety:** Strictly ascending `smoothstep(a, b, x)` (avoids Metal `NaN` bloom smears), `isnan()` guards before bloom, safe zero-length normalizations.
10. **Performance & Battery:** Cap DPR (`<= 2` or `<= 1.25` for heavy 3D), adaptive resolution scaling, 30fps idle throttle (>1.5s), offscreen culling, disable invisible post passes, hide sealed internal 3D layers.
11. **Contrast & Scrims:** Radial ink scrims (`isolation: isolate` + `::before` `z-index: -1`) over bright media for >= 4.5:1 contrast.
12. **Accessibility & Fallbacks:** `prefers-reduced-motion`, non-WebGL fallbacks, modal focus traps (`Esc`), interruptible nav glides, muted opt-in audio.
13. **RTL / Persian Integrity:** NEVER split Persian/Arabic into per-character `<span>`s (split words/lines only), `letter-spacing: 0`, generous line-heights (`1.15–1.35` display, `1.65–1.9` body), mirrored directional motion.
14. **Real Working Controls & Repo Discipline:** Inspect `package.json`, routes, and tokens before editing; preserve existing functionality; no TODO stubs or dead/decorative controls (if an effect is too heavy, ship a lighter working alternative).

---

## 6. Execution & Verification Checklist

Follow the 7 phases: **Discovery → Creative Concept (Anti-AI-Slop + Budget) → UX & Input Architecture → Motion/Graphics Spec → Typed Static Foundation → Incremental Motion/3D Implementation → Deterministic QA.**

Before completing:
- [ ] `tsc --noEmit`, `npm run build`, and linter pass with zero errors.
- [ ] Verify layout at `1280×720`, `1440×900`, `1920×1080`, `2560×1080`, `768×1024`, and `390×844` / `375×667` with zero horizontal scroll, zero console errors, mid-scroll resize stability, loaded fonts, reduced motion, and live browser check (plus dev hooks `?t=`/`?p=`/`?q=` for complex scenes).
