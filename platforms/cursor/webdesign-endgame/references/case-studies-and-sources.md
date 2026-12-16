# Reference Sources & 15 Studio Template Case Studies

## 1. Primary Inspiration Sources

| Source | URL | Primary Focus |
|---|---|---|
| **Vuesax** | https://vuesax.com/ | Animation library, interactive UI components, proximity glow, press ripple, 3D tilt, dock bounce/gooey, dropdown blur/fold |
| **Refero** | https://refero.design/ | Real digital product UI/UX, dashboards, onboarding, checkout, subscriptions, forms, color systems |
| **Webild** | https://www.webild.io/ | 3D website design, interactive storytelling, cinematic product experiences (Soda Brand, Premium Headphones, Racing Driver, Coffee Shop, Web Agency) |
| **UberDesigner** | https://uberdesigner.ai/ | Interactive templates, advanced motion, 3D, WebGL/GLSL, scroll storytelling — Templates: https://uberdesigner.ai/templates/ai-website-templates · Library: https://uberdesigner.ai/library?kind=website |
| **Awwwards** | https://www.awwwards.com/ | Cutting-edge digital studio benchmarks |
| **CSS Design Awards** | https://www.cssdesignawards.com/ | Interaction craft, layout originality, motion excellence |
| **The FWA** | https://thefwa.com/ | Experimental digital experiences, WebGL, spatial web |

### Pattern Extraction Protocol (Never Copy Blindly)
When analyzing any reference for a project, answer six questions:
1. What makes it visually unmistakable in the first 3 seconds?
2. What is its single signature interaction?
3. What is the lightest rendering tier that implements that feel?
4. Why does its layout composition keep copy readable?
5. Which underlying principle adapts cleanly to the current brand?
6. What should explicitly *not* be copied?

Never claim to have inspected a live demo or codebase unless you actually inspected it.

---

## 2. Full Case Studies (Code-Inspected Benchmarks)

### 1. Umbra — https://uberdesigner.ai/t/umbra
- **Tier:** Tier 3 (Raw WebGL2 + Lenis, zero Three.js)
- **Key Techniques:** Ray-traced Black Hole fragment shader (Doppler beaming, photon ring, cursor heating lens, dive flood into accent red), Solar Eclipse shader (lunar limb noise, Baily's beads, diamond ring, auto-exposure revealing corona), transparent loader over distant black hole, word-by-word statement with inline photo chip + odometer, pinned 3D CSS photo tunnel with radial fade mask, seeded PRNG spinning star-chart vinyl disks, scroll-coupled 12-card arc wheel (drag & arrows scroll the page underneath with dwell-plateau `settle` easing), real-time synodic moon-phase departures table with lagging/tilting cursor preview, live world clocks.
- **Stack:** React 19 + TS, Raw WebGL2 single-triangle quad, Lenis 1.3, `@fontsource-variable/archivo` (`font-stretch: 125%`) + `inter`, shared RAF ticker, adaptive pixel-budget scaling.
- **Palette:** `#070404` ink, `#F6DDD6` warm white, `#E3432F` signal vermilion.

### 2. Lucent — https://uberdesigner.ai/t/lucent
- **Tier:** Tier 2 (HTML5 2D Canvas + SVG + GSAP)
- **Key Techniques:** Two-screen zero-video scroll experience; 4K `ImageBitmap` exponential crop-zoom onto iris on Canvas 2D; glowing cyan SVG iris scanner (`pathLength="1"`, SVG Bloom filter, `mix-blend-mode: screen`); wash transition to page background; 4 stacked transparent lens layers fanning out via GSAP-tweened `--spread` custom property; two-way hover/focus/tap between feature cards and layer glow dots (`pointerType === "mouse"` guard); `--u` design-pixel scaling with hidden JS probe.
- **Stack:** React 19 + TS, CSS Modules, GSAP + ScrollTrigger, Canvas 2D, Instrument Sans (`font-stretch: 90% / 91%`).
- **Palette:** `#FAFAFA` bg, `#1F2022` ink, `#61A6F6` optical blue, `#D8FDFF` / `#5FD3FF` scanner glow.

### 3. Liberty — https://uberdesigner.ai/t/liberty
- **Tier:** Tier 4 (Three.js 3D Salon + Packed Binary WebP Film)
- **Key Techniques:** Real 3D Louvre-inspired salon with triplanar stone/plaster materials, planar Fresnel herringbone parquet reflections, camera-velocity shutter-streaked dust and winter snow; drone glide into painting that awakens via organic luminous blots spilling past the gilded frame onto the red wall (edge-folded & blurred to remove rectangle edges); seamless handoff into 24fps packed binary WebP frame-sequence film with LRU GPU memory cap; pull-back into winter salon and invisible circular loop back to day; 3-track timeline-crossfaded ambient audio; adaptive radial scrims (`--scrim`) guaranteeing 4.5:1 contrast over snow/smoke; museum cursor notice ("Please do not touch!"); 7-tier adaptive quality ladder (`?q=0..6`).
- **Stack:** React shell (single render) + standalone Three.js r186 ES engine, custom End-Wall & Lens/Rush shaders, self-hosted Cormorant Unicase + Geist.
- **Palette:** `#0F0B08` ink, `#FBF3E4` paper, `#8C201C` gallery red, `#C9A259` gilt, surgical tricolour progress line.

### 4. Vibetyper — https://uberdesigner.ai/t/vibetyper
- **Tier:** Tier 4 (Procedural Three.js + Post-Processing + N8AO)
- **Key Techniques:** 100% procedural low-profile mechanical keyboard in centimeter scale with instanced keycaps/switches/springs; three `onBeforeCompile` shader patches (per-instance legend UV atlas + glow, bottom-lit smoked switch housing, top-down mipmapped backlight spill); preloader as continuous Fritsch–Carlson monotone spline flight parameterized by felt speed (`∫ ds / clearance`) with bouncing keycap rain; 7-layer vertical explode with auto-aligned single-column leader-line callouts (`--lead`); analytic ray-plane spring key hover; studio softbox PMREM lighting; dynamic resolution scaling + 30fps idle throttle + dev stills (`?t=`, `?p=`).
- **Stack:** React 19 + TS, Three.js, `postprocessing` (DoF, reprojection camera motion blur, mipmap bloom, AgX, vignette, grain), `n8ao`, paused GSAP timelines, Instrument Sans + Newsreader.
- **Palette:** `#000000` black, `#F3F2F0` warm white, `#E67E22` / `#D9561C` ember orange.

### 5. Alpha.Project — https://uberdesigner.ai/t/alpha-project
- **Tier:** Tier 3 (Zero-Library Raw WebGL1 + CSS Keyframes)
- **Key Techniques:** 120-frame ice cave journey with paired half-res depth maps for 2.5D pointer parallax; priority frame queue (frame 0 → 1–8 → batches of 4 + instant jump to scrubbed frame); WebGL FBM noise burn/melt preloader with white glowing rim calibrated for ultrawide corners; real canvas-sampled frosted glass (replaces `backdrop-filter` inside fading cards without capturing dark shade); optical `text-box: trim-both cap alphabetic` with `@supports not` metric fallbacks; StrictMode-safe imperative WebGL canvas lifecycle.
- **Stack:** React 19 + TS, zero animation/3D dependencies, Instrument Sans (`91%`) + Instrument Serif Italic.
- **Palette:** `#02060B` night, `#061120` stage, `#609ACA` frost blue, `#61A6F6` ice CTA, `#FFFFFF` white.

### 6. Easylog — https://uberdesigner.ai/t/easylog
- **Tier:** Tier 2 (HTML5 2D Canvas + GSAP Intro)
- **Key Techniques:** Floating bare/mossy log pair aligned pixel-for-pixel; cursor-painted moss mask driven by timestamped exponential-decay brush stamps (avoids 8-bit `destination-out` ghosting), with full moss on `hover: none` touch devices independent of viewport width; real `ReadableStream` byte-progress preloader with logarithmic `log2` block pixelation (64px → 1px) + 2.6x zoom settle; blur-in reveals with `clearProps: "filter"` to keep glass nav `backdrop-filter` intact.
- **Stack:** React 19 + TS, GSAP (intro only), Canvas 2D offscreen mask & sprite, Instrument Serif Italic + Instrument Sans.
- **Palette:** `#C8E6FF → #3085D2` sky radial gradient, `#FFFFFF` white, `#D0F24B` lime CTA, `#17242B` ink.

### 7. Hot Slice — https://uberdesigner.ai/t/hot-slice
- **Tier:** Tier 1 (Editorial GSAP + SVG + Lenis)
- **Key Techniques:** 4-tier `rem` viewport scaling + scoped `data-theme` block remapping; SVG sauce drizzles with `feTurbulence` + `feDisplacementMap` organic filter; curved SVG `<textPath>` velocity-boosted ribbon; scroll-inked letter-by-letter `color-mix()` trail; FLIP grid filtering; dynamically measured S-curve SVG delivery route with tangent-following courier & sticky countdown clock; split-zone directional cursor + mid-flight queued review card stack; chat-bubble FAQ with reactive SVG illustration; 3D `rotateY` door opening on Order button hover; velocity-stretched elastic footer wordmark.
- **Stack:** React 19 + TS, GSAP + ScrollTrigger, Lenis (desktop fine-pointer only), `useSyncExternalStore` cart, self-hosted Bricolage Grotesque (`75%` condensed) + Geist.
- **Palette:** `#FFF4DA` cream, `#FFFBF0` paper, `#E8371E` tomato, `#FFC93C` yellow, `#1E8E4E` basil, `#23120B` ink.

---

## 3. Additional Reference Patterns (Verify Live Before Relying on Specifics)

8. **Quietbox** (https://uberdesigner.ai/t/quietbox) — LED matrix face animation, pixel cloud interaction, scroll camera dive, CRT power-off, pixel dissolve, exploded view, live dot-matrix wordmark (white/black/gray/orange).
9. **Tidewell** (https://uberdesigner.ai/t/tidewell) — 3D cloth simulation, pointer fabric stretch, water shader & caustics, rolling date digits, multi-theme token switching, stripe/brush/tile-flip/zip transitions.
10. **Escape Velocity** (https://uberdesigner.ai/t/escape-velocity) — Scroll-speed-based editing, BPM-synced transitions, film timecode HUD, velocity counter, fireworks/lightning, Web Audio synthesis & scroll-synced sound.
11. **GRUND** (https://uberdesigner.ai/t/grund) — CSS 3D camera movement, 90-degree column rotation, scroll-driven product drawing, drag-and-drop assembly, animated pricing (Bauhaus palette).
12. **Grams** (https://uberdesigner.ai/t/grams) — Procedural 3D product modeling, inertial drag slider, animated counter, blend modes, dynamic color changes.
13. **Your Sphere** (https://uberdesigner.ai/t/your-sphere) — Custom sphere physics, skinned hand rig, grip solver, liquid sphere shader, hover-to-attract, frame-exact recorder.
14. **Percept** (https://uberdesigner.ai/t/percept) — Raymarching, glass refraction, pointer-following lens, click ripple, ring gauge, hold-to-read interaction, tone switching.
15. **Cathode** (https://uberdesigner.ai/t/cathode) — CRT bulge, ASCII cursor trail, lens distortion, scanlines, folding cards, WebGL lens fallback, synthesized SFX.
