# Technical Stack, 2D Canvas, WebGL/GLSL, 3D & Performance Engineering Manual

## 1. Core Technology Reference

| Tool / Layer | Purpose | Reference |
|---|---|---|
| **GSAP (3.13–3.15+)** | Complex timelines, `ScrollTrigger`, scrub/pin, FLIP, SVG draw, `quickTo`, `gsap.context()` | https://gsap.com/docs/v3/ |
| **Lenis (1.3+)** | Desktop smooth scroll & inertia synced to master RAF / GSAP ticker (keep native scroll on touch/mobile) | https://github.com/darkroomengineering/lenis |
| **Zustand / `useSyncExternalStore`** | Shared state across UI and 3D scene (use mutable `useRef` objects, never React state, for 60fps animation values) | https://zustand.docs.pmnd.rs/ |
| **Motion for React** | Component gestures, `AnimatePresence`, spring layout transitions (don't overlap with GSAP on the same DOM node) | https://motion.dev/docs/react |
| **Three.js (+ R3F / Drei)** | Procedural/GLB 3D scenes, `InstancedMesh`, `onBeforeCompile`, PMREM environments, planar reflections | https://threejs.org/docs/ |
| **`postprocessing` + `n8ao`** | Half-res contact AO (`N8AOPostPass`), DoF, reprojection camera motion blur, mipmap bloom, AgX tone mapping, vignette, grain | npm: `postprocessing`, `n8ao` |
| **Raw WebGL1 / WebGL2 + GLSL** | Zero-framework single-triangle full-screen shaders (ray tracing, eclipses, FBM melt, depth parallax) | https://developer.mozilla.org/en-US/docs/Games/Techniques/3D_on_the_web/GLSL_Shaders |
| **HTML5 2D Canvas + `ImageBitmap`** | Zero-video 4K crop-zoom, time-decaying masks, logarithmic pixelation, canvas-sampled real frosted glass | Native Web Platform |

---

## 2. HTML5 2D Canvas Studio Recipes (Tier 2)

### A. Zero-Video 4K Exponential Crop-Zoom
Redraw only the visible sub-rectangle of a 4K `ImageBitmap` each frame so zooming 6x–10x into a detail stays razor-sharp (unlike CSS `transform: scale()` which blurs a cached texture):
- Cover-fit initial scale `s0 = Math.max(W / img.width, H / img.height)` with vertical framing bias (e.g., `0.25` crop from top to keep heads framed on ultrawide).
- Exponential zoom: `s = s0 * Math.pow(s1 / s0, zoom)` so perceived zoom speed stays uniform.
- Redraw only when `zoom`, `extra`, or canvas size changes; resize backing store via `ResizeObserver` capped at `min(devicePixelRatio, 2)`.

### B. Time-Decaying Dual-Layer Brush Mask (No 8-Bit Ghosting)
Never fade a 2D mask canvas by repeatedly painting translucent `destination-out` rects — 8-bit alpha rounding stalls at 10–50% and leaves permanent ghost trails.
Instead:
1. Store brush stamps `{ x, y, strength, born }` sampled at fixed travel intervals (`0.12 * radius`) while moving and every `50ms` while resting.
2. Each frame, clear the half-res offscreen mask canvas, filter out stamps with `strength * Math.exp(-(now - born) / tau) < 0.004`, and redraw remaining stamps with a pre-rendered radial gradient sprite.
3. Composite the revealed image onto a layer canvas with `destination-in` using the mask, then draw over the base image.
4. On `(hover: none)` touch devices, render the revealed layer cleanly without requiring hover.

### C. Canvas-Sampled Real Frosted Glass
When `backdrop-filter` breaks inside fading containers or undesirably blurs dark overlay gradients, draw blurred crops directly from the underlying WebGL/2D canvas (with `preserveDrawingBuffer: true`):
- Expand each glass canvas by `pad = blur * 2` around its host bounding rect so edges sample surrounding pixels cleanly.
- Set `ctx.filter = \`blur(${blur * scale}px)\`` and draw the offset source canvas region; skip hidden or zero-size hosts.

### D. Logarithmic Pixelation-to-Sharpness Preloader
Tween `log2(blockSize)` linearly from `6` (64px) to `0` (1px) so blocks halve at a steady perceptual pace: draw scene into a `1 / blockSize` offscreen buffer, then upscale back with `imageSmoothingEnabled = false`.

---

## 3. Raw WebGL & GLSL Engineering (Tier 3)

### Single-Triangle Full-Screen Quad
Draw one oversized clip-space triangle `[-1, -1, 3, -1, -1, 3]` instead of a 2-triangle quad (eliminates diagonal overdraw seam) with `antialias: false`.

### Adaptive Pixel-Budget Resolution Scaling (`adaptiveScale`)
Maintain smooth frame pacing across GPUs without manual quality switches:
- Compute buffer size from a pixel budget (e.g. `1.1e6`–`2.4e6` pixels) multiplied by `scale * min(dpr, 2)`.
- Track exponential moving average frame time (`ema += (dtMs - ema) * 0.05`): step `scale` down when `ema > 26ms`, step up gently when `ema < 13ms` (clamp `min..max`).
- Freeze scaling during deterministic video capture (`?capture`).

### Strict Cross-GPU GLSL Safety
- **Ascending `smoothstep` only:** `smoothstep(a, b, x)` where `a >= b` is undefined in GLSL and produces `NaN` on Apple Metal — which bloom smears across the whole frame. Always write `1.0 - smoothstep(low, high, x)`.
- **NaN & HDR Guards:** Before bloom, check `if (isnan(c.r + c.g + c.b + c.a)) c = vec4(0.0);` and clamp peak radiance (`min(c, vec3(16.0))`).
- **Safe Normalization:** Write `v / max(length(v), 1e-4)` when normalizing interpolated normals or deltas.
- **Ultrawide Corner Reach:** For radial burn/melt shaders, scale max threshold by viewport aspect diagonal `length(vec2(0.5 * aspect, 0.5))` + noise margin so corners clear cleanly on `2560×1080` ultrawides.

---

## 4. Three.js, Camera Rigs & Post-Processing (Tier 4)

### Geometry & Draw-Call Discipline
- **Instancing:** Group repeated parts (e.g., keycaps by size, switches, LEDs) into `InstancedMesh` with `DynamicDrawUsage`, updating matrices from plain JS state objects once per frame.
- **Static Mesh Consolidation:** Merge static meshes sharing the same material + shadow flags into a single `BufferGeometry` (taking care to flip triangle winding when `matrix.determinant() < 0`).
- **Sealed Layer Culling:** Skip rendering internal layers (foam, PCB, battery, switch bottoms) while `explode === 0` and `slide === 0`.

### `onBeforeCompile` Shader Injections
Extend standard Three.js PBR materials without rewriting lighting:
- **Triplanar World-Space Mapping:** Sample stone/plaster/marble from XY/XZ/ZY world coordinates weighted by `pow(abs(normal), 4.0)` — zero UV seams on architecture.
- **Top-Down Emissive Bounce Spill:** Render glowing emitters alone onto Layer 1 into a small mipmapped `HalfFloatType` `WebGLRenderTarget` every 2nd frame; sample mip levels `1.0` and `3.5` in `#include <emissivemap_fragment>` on surrounding surfaces.
- **Planar Floor Reflection:** Render the scene from a mirrored camera below `FLOOR_Y` every 2nd frame at 50–60% resolution; blend with grazing Fresnel + vertical blur taps.

### Studio Softbox PMREM Environment
Build an offscreen black `THREE.Scene` containing 5–7 positioned emissive `PlaneGeometry` softboxes (warm key, crisp rim, cool fill, dim warm floor bounce) and bake once via `PMREMGenerator.fromScene(scene, 0.02)` — crisp studio reflections with zero HDRI file weight.

### Camera Rig & Felt-Speed Spline Flight
- **Orbit + Free-Flight Blend:** Express narrative shots as tweenable orbit parameters (`tx, ty, tz, az, el, dist, fov, roll, shiftX, shiftY, fit`) and blend smoothly from a free-flight preloader via `flight.mix` (1 → 0).
- **Off-Axis Shift-Lens (`setViewOffset`):** Offset the 3D subject cleanly around typography without tilting camera perspective, adjusting `fit` and `portraitLift` on narrow aspect ratios (`aspect < 1`).
- **Monotone Cubic Splines (Fritsch–Carlson):** Interpolate camera keyframes without overshoot so tight corridors hold exact height.
- **Felt-Speed Parameterization:** Integrate `∫ ds / clearance` (where `clearance` is smoothed distance to nearest bounding box) so camera speed feels constant whether skimming 5mm over a circuit board or pulling back to full view.
- **Analytic Ray-Plane Hover:** Intersect the cursor ray with a local mathematical `THREE.Plane` in the model's inverted world matrix and test key rectangles analytically — orders of magnitude faster than mesh raycasting.

### Post-Processing Budget (`postprocessing` + `n8ao`)
- Order: `RenderPass` → `N8AOPostPass` (`halfRes: true`, `"Low"` quality) → `DepthOfFieldEffect` (`resolutionScale: 0.5`) → `MotionBlurEffect` (camera depth reprojection) → `BloomEffect` (`mipmapBlur: true`) + `ToneMappingEffect` (`AGX`) + `VignetteEffect` + `NoiseEffect` (`0.05` opacity).
- **Auto-Bypass:** Disable `focusPass` when `bokeh <= 0.6` and disable `blurPass` when `motionBlur <= 0.01` or on the first/jumped frame.

---

## 5. Packed Binary Frame Sequences & Lifecycle Safety

### Packed WebP Film Streams
- Format: `uint32 frameCount` + `(frameCount + 1) uint32 byteOffsets` + concatenated WebP blobs (720p on phones, 1080p on desktop/tablet).
- Probe `createImageBitmap` support once on a 2×2 test canvas (`imageOrientation: 'flipY'`, `premultiplyAlpha: 'none'`, `colorSpaceConversion: 'none'`).
- Prefetch ahead in scroll direction (`step` proportional to scroll pace), evict oldest textures beyond an LRU byte cap (e.g., 90MB phone / 340MB desktop), and never fall back to a future frame (prevents backward stutter).

### Idle Throttling, Offscreen Culling & Cleanup
- **Idle 30fps:** When scroll is settled and no pointer/wheel/key input occurred for `> 1500ms`, skip every other frame.
- **Offscreen Culling:** Return immediately at top of `onFrame` if `el.getBoundingClientRect().bottom < 0 || top > innerHeight`.
- **Full Cleanup:** Abort listeners (`AbortController`), stop animation loops, revert GSAP contexts, disconnect `ResizeObserver`/`IntersectionObserver`, dispose all geometries/materials/textures/renderTargets/composers, and lose WebGL context on unmount.
