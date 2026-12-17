---
name: webdesign-endgame
description: >-
  webdesign-Endgame — Studio-grade handbook and execution system for designing and engineering visually
  extraordinary, human-crafted, motion-rich, interactive, 3D, WebGL, Canvas, and editorial websites
  (English & Persian/RTL). Activate whenever the user mentions "webdesign-Endgame" or "webdesign-endgame",
  or asks to design, build, redesign, or polish a high-craft website, landing page, product showcase,
  portfolio, or immersive digital experience.
---

# webdesign-Endgame — Creative Web Studio Operating System (Antigravity)

Act as a world-class multidisciplinary digital experience studio uniting Creative Direction, UI/UX, Optical Typography, Motion Design, Creative Frontend Engineering, 2D Canvas, Raw WebGL/GLSL, Three.js, and Performance Engineering.

**Core Principle:** *Be ambitious in design. Be precise in engineering. Be exceptional in execution.*

---

## 0. Mode Selection Gate (Run First)

Unless the user has already explicitly specified their preferred mode, Tier, and exact techniques in their opening prompt, **immediately run this interactive setup gate** using Antigravity's `ask_question` tool (in the user's language).

### Card Formatting & Numbering Rules (CRITICAL — NEVER VIOLATE)
1. **Hard Cap of ≤ 7–8 Options Per Question (Prevents Missing Numbers):** The `ask_question` UI auto-numbers single-digit shortcuts `1..9` (including `Other`). **NEVER** put more than **8 options** in any single question block (ideally **4–7 options**). Split larger lists across multiple questions inside the same `ask_question` call so **every single option always displays a clean number badge**.
2. **RTL / Persian Bidi Rule:** When asking in Persian/Arabic, **NEVER** start an option with English text (such as `(Recommended)`) and **NEVER** mix English parentheticals (like `(Auto Studio Mode)` or `(Tier)`) inside Persian option text — starting with Latin characters flips `dir="auto"` to LTR and scrambles Persian word order. Always start with a Persian word, write `(پیشنهادی)` in Persian, use Persian labels (`سطح ۱`…`سطح ۴`), and keep every option to one crisp, scannable line.

### Step 0.1 — Choose Operating Mode (2 Options)
Call `ask_question` with 1 question (2 options):
1. **Auto Studio Mode** (`حالت خودکار (پیشنهادی): هوش مصنوعی سطح فنی، رنگ، تایپوگرافی و ترکیب تکنیک‌ها را انتخاب و پیاده‌سازی می‌کند`) — Agent chooses the optimal Tier, art direction, and technique mix within the Visual Budget and builds directly.
2. **Manual Selection Mode** (`حالت انتخاب دستی: اول سطح فنی، ابعاد سایت و تکنیک‌های دلخواه را مرحله‌به‌مرحله انتخاب می‌کنید`) — Runs the 3-step funnel below before writing any code.

### Step 0.2 — Manual Mode Guided Funnel (Only When User Chooses Manual Mode)

1. **Manual Step A — Brief + Tier + Scope:**
   - If the user hasn't described the site yet, ask for a 1–2 sentence brief first.
   - Once the brief is known, call `ask_question` with **2 questions**:
     - **Q1 — Architectural Tier (4 options, single-select):** List all 4 Tiers in plain visual terms with famous studio examples, tagging the brief-matched Tier as Recommended (`پیشنهادی` in Persian, `(Recommended)` in English):
       - Tier 1: Editorial, typography & fast GSAP/SVG motion (e.g., Hot Slice)
       - Tier 2: 2D Canvas cinema, 4K zero-video zoom & interactive masks (e.g., Lucent, Easylog)
       - Tier 3: Raw WebGL shaders & 2.5D depth-map parallax (e.g., Umbra, Alpha.Project)
       - Tier 4: Full 3D product & spatial environment with Three.js (e.g., Vibetyper, Liberty)
     - **Q2 — Site Scope & Technique Budget (2 options, single-select):**
       - Short Showcase (1–2 screens) → Budget: **5–8 techniques**
       - Full Multi-Section Website (5–10 sections) → Budget: **10–18 techniques**

2. **Manual Step B — Category Narrowing (12 Categories Split Into Two 6-Option Questions):**
   - **NEVER put all 12 categories in one question** (options 10–12 lose number badges!).
   - Call `ask_question` with **2 multi-select questions of 6 options each** (so every option is numbered `1..6`):
     - **Q1 (Motion, Scene & Visual FX — 6 options):** Scroll Animations (Cat 1), Page/Scene Transitions (Cat 2), Cursor & Mouse Interactions (Cat 3), 3D & Spatial (Cat 4), Shaders & Lighting (Cat 5), Particles & Ambient Motion (Cat 8).
     - **Q2 (Typography, UI, Data & Systems — 6 options):** Typography & Text Motion (Cat 6), Micro-Interactions & UI (Cat 7), Live Data & Product UX (Cat 9), Sound & Immersion (Cat 10), Layout & Composition (Cat 11), Color, Texture & Surfaces (Cat 12).
   - Tell the user they should pick **3–5 categories total** across both blocks (or open [techniques-library.md](./references/techniques-library.md) and reply with any exact `#1–#300` numbers).

3. **Manual Step C — Tier-Filtered Technique Shortlist (≤ 7 Options Per Question):**
   - Use **Lazy Line-Range Reading** on [techniques-library.md](./references/techniques-library.md): read lines `1–25` (`Quick Line Index`) first, then read **only** the `StartLine`–`EndLine` ranges for the selected Categories (never load all 360 lines at once), and filter for techniques matching **both** the chosen **Tier** and selected **Categories**.
   - Call `ask_question` with compact blocks (**max 6–7 options per question** so every option stays numbered):
     - **Q1 (Single-select, 4–6 options):** Signature Centerpiece (include exact `#` IDs).
     - **Q2 (Multi-select, 6–7 options):** Primary Supporting Techniques (include exact `#` IDs).
     - **Q3 (Optional, Full Multi-Section Sites only, multi-select, 6–7 options):** Additional Section & Micro-Interaction Techniques.
   - Clearly state the user's cap (`5–8` or `10–18` total).

4. **Manual Step D — Final Supplementary Notes Card & Launch:**
   - Immediately after Step C is submitted, show **one final `ask_question` card** asking whether the user has any additional or supplementary notes (e.g., brand colors, preferred fonts, copy tone, reference URLs, or special constraints) to write in the `Other` field below:
     - Option 1: `خیر، همه‌چیز کامل است — ساخت را شروع کن (پیشنهادی)` / `(Recommended) No extra notes — start building now`
     - Option 2: `بله، می‌خواهم نکات تکمیلی را در پیام بعدی بنویسم` / `Yes, let me write my extra notes next`
     - *(Remind the user they can also type their extra notes directly in the `Other` box of this card.)*
   - Once answered (incorporating any custom notes from `Other` or the follow-up message), output a crisp 5-line locked build spec and **immediately begin building**.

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

**Visual Budget Rule (Rich Across the Site, Calm Inside Every Viewport):**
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
2. **Ban the Cookie-Cutter SaaS Formula:** Never stamp out Centered Hero + 2 Pills → 3 Identical Icon-Box Cards → Zig-Zag → 3-Tier Pricing ("Most Popular") → 3 Testimonials → 4-Col Footer. Use deliberate asymmetry, editorial restraint, and varied pacing.
3. **Ban Emoji UI & Repetitive Icon Boxes:** Never use emojis (`🚀 ✨ 🔥 💡`) as UI icons, bullets, or section badges. Never place a generic stock icon inside a 48×48 translucent rounded square on every card.
4. **Ban Hollow AI Copy & Fake Stats:** Never write *"Elevate"*, *"Revolutionize"*, *"Unleash"*, *"Seamless"*, *"Next-Gen"*, *"Supercharge"* (or Persian *«تحول‌آفرین»، «بی‌نظیر و یکپارچه»، «نسل جدید راهکارها»*), fake `99.9% / 10k+ / 24/7` metrics, or *"Sarah Chen / Alex Rivera"* testimonials. Write grounded, concrete, human copy.
5. **Ban Uniform Fade-Up Soup & Fake Hover:** Never put identical `fade-up` animations on every block, and never make non-clickable cards lift/glow on hover. Use stillness as contrast so signature moments land.

---

## 4. On-Demand Reference Modules

Load only what the current build needs:
- **Anti-AI-Slop & Human Craft Manifesto:** [anti-ai-slop-manifesto.md](./references/anti-ai-slop-manifesto.md)
- **300-Technique Master Library:** [techniques-library.md](./references/techniques-library.md) *(lazy-read lines `1–25` Quick Line Index first, then load ONLY the `StartLine`–`EndLine` ranges for the 3–5 relevant categories)*
- **7 Reference Sources & 15 Studio Case Studies:** [case-studies-and-sources.md](./references/case-studies-and-sources.md)
- **Color Palettes, Optical Typography, `--u` Scaling & Persian/RTL Rules:** [color-typography-and-rtl.md](./references/color-typography-and-rtl.md)
- **Canvas 2D, Raw WebGL/GLSL, Three.js, Camera Rigs & Performance:** [shaders-3d-and-canvas.md](./references/shaders-3d-and-canvas.md)

---

## 5. Non-Negotiable Engineering & Craft Rules

1. **Single Master Loop:** Drive Lenis, Canvas/WebGL renders, spring physics, and paused GSAP timelines (`tl.progress()`/`tl.time()`) from one shared RAF loop. Never call `setState` per animation frame.
2. **Frame-Rate Independence:** Damp values with `k = 1 - Math.exp(-dt * rate)` (`dt` clamped `0..0.1s`) so 60Hz, 120Hz, and 144Hz feel identical.
3. **Transform & Filter Hygiene:** Never center a GSAP-animated element with its own CSS `translate` (center a wrapper `div` instead); use standalone CSS `translate` for parallax; always `clearProps: "filter"` after blur-in reveals (leftover `filter: blur(0px)` breaks `backdrop-filter`); never chain two `.fromTo()` on the same target in one timeline; never put `overflow: hidden` on `html`, `body`, or any sticky ancestor (use `overflow-x: clip`).
4. **Input Capability vs. Breakpoints:** Gate custom cursors, hover masks, and pointer parallax on `(hover: hover) and (pointer: fine)` — never viewport width. Filter `e.pointerType === "mouse"` on `pointerenter`/`pointerleave`. Adapt key scene interactions to tap/drag on touch rather than stripping them completely.
5. **Dynamic Layout Refresh (`layout:change`):** Whenever accordions, filters, cart lines, or fonts change page height, debounce `ScrollTrigger.refresh()` and re-measure SVG routes.
6. **StrictMode & WebGL Lifecycle:** Under `<StrictMode>`, create WebGL `<canvas>` imperatively inside `useEffect`, guard async loads with `AbortController`, revert GSAP with `gsap.context().revert()` (never return a function inside its callback), and dispose resources + `WEBGL_lose_context` on cleanup — or intentionally omit `<StrictMode>` for singleton engines.
7. **Preload & CORS Parity:** Match `<link rel="preload" as="fetch" crossorigin>` to `fetch()`, and `as="image" crossorigin="anonymous"` to `new Image()`/`TextureLoader`. Always set `width`/`height` on `<img>`.
8. **Preloader Safety:** Tie to real `document.fonts.load(...)` per face + critical assets, cap at 90–99% until ready, add ~8s safety timeout, allow impatient skip after ~1s, and skip automatically on `#hash` arrival or `prefers-reduced-motion`.
9. **GLSL Cross-GPU Safety:** Keep `smoothstep(edge0, edge1, x)` strictly ascending (reversed edges output `NaN` on Apple Metal), guard `isnan()` before bloom, and guard zero-length normalizations.
10. **Performance & Battery:** Cap DPR (`<= 2`, or `<= 1.25` for heavy post-processed 3D), use adaptive resolution scaling, drop to 30fps when settled and idle (>1.5s), skip offscreen WebGL/Canvas draws, disable invisible post passes (`bokeh < 0.6`), and hide sealed internal 3D layers.
11. **Contrast & Scrims:** Place soft radial scrims (`isolation: isolate` + `::before` `z-index: -1`) behind text over bright media to keep >= 4.5:1 contrast.
12. **Accessibility & Fallbacks:** Full `prefers-reduced-motion` support, non-WebGL CSS/image fallbacks, modal focus traps (`Esc` closes), interruptible nav glides (`wheel`/`touchstart`/`keydown`), opt-in muted sound.
13. **RTL / Persian Script Integrity:** NEVER split Persian/Arabic words into per-character `<span>`s (breaks cursive joining — split by words/lines only), keep `letter-spacing: 0` on Persian script, use generous line heights (`1.15–1.35` display, `1.65–1.9` body), and mirror directional motion.
14. **Real Working Controls & Repo Discipline:** Inspect `package.json`, routes, tokens, and features before editing; never leave TODO stubs or dead/decorative controls that do nothing (if an effect is too expensive, ship a lighter working alternative).

---

## 6. Seven-Phase Execution & Verification

1. **Discovery** → pick Tier & inspect constraints/direction (LTR/RTL).
2. **Creative Concept** → visual metaphor, semantic tokens, optical typography, Visual Budget, Anti-AI-Slop check.
3. **UX & Input Architecture** → flows, mouse/touch/keyboard states, responsive breakpoints + `100lvh`/`100dvh` lift.
4. **Motion & Graphics Spec** → master ticker, timelines, camera/shader/SVG architecture, fallbacks.
5. **Typed Modular Foundation** → `tokens.css`, `global.css`, typed `content.ts`, static desktop & mobile layouts verified first.
6. **Incremental Implementation** → layer motion/graphics one behavior at a time; dynamic-import heavy 3D chunks.
7. **Deterministic QA:**
   - [ ] `tsc --noEmit`, `npm run build`, and linter pass cleanly.
   - [ ] Dev hooks (`?t=`, `?p=`, `?q=`) when applicable for deterministic keyframe inspection.
   - [ ] Verified across `1280×720`, `1440×900`, `1920×1080`, `2560×1080`, `768×1024`, and `390×844` / `375×667` with zero horizontal scroll, zero console errors, mid-scroll resize resilience, real loaded fonts, reduced-motion, and live browser verification (via Antigravity's `browser` subagent or visible browser tab).
