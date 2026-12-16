# Anti-AI-Slop Manifesto — How to Make Websites Feel Human-Designed

> **Core Truth:** Visitors recognize an "AI-generated website" within 1.5 seconds — not because of one huge error, but because of **predictable statistical defaults** in layout, color, typography, icons, copy, and motion. Breaking those defaults deliberately is what makes a site feel crafted by a senior human art director.

---

## 1. Visual & Color Anti-Patterns (NEVER Do These)

- **NEVER default to "AI SaaS Dark Mode":** Dark slate (`#0F172A` / `#0B1120`) + glowing indigo/purple-to-cyan gradients (`#6366F1 → #06B6D4`) + radial ambient neon blobs behind every section. Unless a client's real brand identity specifically mandates it, ban this palette outright.
- **NEVER scatter glowing borders or `box-shadow` halos on every card:** When everything glows, nothing has hierarchy. Reserve luminance/glow for a single focal object or active state.
- **NEVER apply rainbow/multi-stop gradient text (`bg-clip-text`) to every heading:** Real studios use sharp ink-on-surface contrast, typographic weight/width contrast, or a single surgical accent color on 1–3 key words.
- **NEVER abuse frosted glass (`backdrop-filter: blur()`) over flat dark backgrounds:** Glass only looks real when there is rich photography, light, 3D geometry, or motion moving underneath it (and if fading/layered, sample the underlying canvas directly).
- **NEVER use dim accent text on dark backgrounds:** Readable body and secondary text on dark grounds should always be warm white or calibrated neutral — never low-contrast dim red, dim blue, or muddy purple.

---

## 2. Layout & Composition Anti-Patterns (NEVER Do These)

- **NEVER stamp out the "AI Landing Page Formula":**
  `Centered Hero + 2 Pill Buttons + Fake Dashboard Screenshot` → `Logo Bar` → `3-Column Icon Feature Cards` → `Alternating Zig-Zag` → `3-Column Testimonials` → `3-Tier Pricing (middle card scaled 1.05 with "Most Popular")` → `4-Column Footer`.
  Break this rhythm with intentional editorial compositions: asymmetric splits, full-bleed stages, sticky split galleries, overlapping transitions, numbered indices, or single-purpose narrative screens.
- **NEVER center-align everything:** Centered headings + centered paragraphs + centered cards on every section feel robotic. Mix strong left/start-aligned editorial columns, edge-pinned metadata, asymmetric negative space, and full-width typographic anchors.
- **NEVER wrap every piece of content in an identical bordered rounded box (`rounded-2xl border p-6`):** Let typography, rules/hairlines, photography, and negative space define structure. Cards are a deliberate tool, not mandatory containers for every paragraph.
- **NEVER use uniform vertical spacing everywhere:** Human designers vary pacing — tight, dense data strips alternating with vast breathing room (`14vh`–`22vh`) and pinned immersive pauses.

---

## 3. Iconography, Badges & Media Anti-Patterns (NEVER Do These)

- **NEVER use emojis (`🚀 ✨ 🔥 💡 ⚡ 🎯 🏆`) as UI icons, section eyebrows, list bullets, or CTA decorations:** Nothing screams "AI prompt output" faster than `✨ Supercharge your workflow 🚀`. Use crisp typographic markers, hairlines, numbers (`01`–`04`), custom minimal SVGs, or pure clean text.
- **NEVER put a generic stock icon inside a 48×48 translucent colored rounded square at the top-left of every feature card:** Replace repetitive icon-boxes with typographic numbers, real interactive micro-demos, custom domain illustrations, photography, or live visual indicators linked to a centerpiece.
- **NEVER add fake pill badges above every single section heading** (`✨ Features`, `🔥 Testimonials`, `⚡ Why Choose Us`): Use quiet editorial eyebrows, section indices, or let the headline stand alone with confidence.
- **NEVER drop random generic 3D blobs, floating toruses, or low-effort particle webs behind text:** Every 3D or WebGL element must have an unmistakable conceptual connection to the brand (a lens, a keyboard, an eclipse, an ice cave, a gallery).

---

## 4. Typography Anti-Patterns (NEVER Do These)

- **NEVER settle for default uncalibrated system/Inter headings at modest scale (`36px` H1 over `16px` body):** Establish dramatic, intentional typographic hierarchy (display scale `64px–160px+` vs. `12px–16px` functional labels), pair contrasting voices (e.g., wide/condensed variable display + crisp grotesque, or italic serif + optical sans), and calibrate `font-stretch` and `text-box: trim-both`.
- **NEVER leave awkward widows/orphans or ragged headline breaks:** Shape headlines to intentional 2–3 line silhouettes with deliberate widths (`max-width: ...ch` or responsive `<br class="wide">`).
- **NEVER violate Persian/Arabic cursive script physics:** Never apply `letter-spacing` on Persian text, never wrap Persian characters in individual `<span>`s (splits joined letters), and never squeeze Persian lines to Latin `0.85–0.9` line-heights.

---

## 5. Copywriting & Fake-Data Anti-Patterns (NEVER Do These)

- **BAN hollow AI buzzwords (English):** *"Elevate"*, *"Revolutionize"*, *"Unleash"*, *"Seamless"*, *"Next-Gen"*, *"Supercharge"*, *"Cutting-Edge"*, *"Game-Changer"*, *"Unlock the power of"*, *"Empower your journey"*, *"Crafted to perfection"*.
- **BAN hollow AI clichés (Persian):** *«تحول‌آفرین»*، *«تجربه‌ای بی‌نظیر و یکپارچه»*، *«نسل جدید راهکارهای هوشمند»*، *«دنیایی از امکانات»*، *«به سطح بعدی ببرید»*.
- **BAN fake round vanity stats & placeholder personas:** Never invent `99.9% Uptime`, `10,000+ Happy Customers`, `500+ Enterprise Clients`, `24/7 Support`, or cliché testimonials by *"Sarah Chen, CEO at TechFlow"* / *"Alex Rivera"* / *"علی رضایی، مدیرعامل"*.
- **Write like a real human studio:** Use concrete, grounded, domain-specific specifics (e.g., *"48-hour dough. 450° oak fire. 90 seconds in the oven."* or *"Twelve guests, two astronomers, no streetlights for a hundred kilometres."*).

---

## 6. Motion & Interaction Anti-Patterns (NEVER Do These)

- **NEVER apply the exact same `fade-up + translateY(20px)` animation to every element down the page:** Monotonous fade-ups make a site feel like a PowerPoint template. Vary motion grammar intentionally: mask reveals, scroll-scrubbed spatial shifts, FLIP layout rearrangements, optical focus/blur clears, or SVG stroke draws.
- **NEVER animate static, non-clickable cards on hover:** If a card lifts, scales, and glows on hover, the user expects clicking it to do something. Only interactive controls or genuine two-way linked elements (e.g., hovering a feature lights its corresponding layer on a 3D product) should react to hover.
- **NEVER animate everything simultaneously:** Great motion requires **stillness as contrast**. Hold quiet sections still so the Signature Centerpiece hits with cinematic weight.
- **NEVER ship sluggish, bouncy, or uninterruptible motion:** Avoid sluggish `1.5s` hover transitions on buttons, excessive rubbery bounces everywhere, or scroll hijacks that fight user input.

---

## 7. The "Human Art Director" Craft Checklist

Before finishing any design, ask yourself these 7 studio checks:
1. **Unmistakable First 3 Seconds:** If you blur the logo, could someone still recognize this site's art direction and mood?
2. **One Real Visual Metaphor:** Does the centerpiece visually *express* the subject (not just decorate it)?
3. **Restraint & Negative Space:** Is there generous, deliberate emptiness giving the focal point authority?
4. **Tactile Material Cohesion:** Do surface colors, shadows, borders, grain, lighting, and font weights feel like they belong to one physical world?
5. **Authentic Micro-Details:** Are there 2–3 human craft touches visitors delight in discovering (e.g., real moon phases, a door opening on button hover, a museum "Please do not touch!" cursor, live timezone clocks, exact tabular odometers)?
6. **Human Copy Tone:** Does every headline, button, empty state, and error message sound like an intelligent human with taste wrote it?
7. **Zero AI Tells:** Zero unsolicited purple neon glows, zero emoji bullets, zero 3-card icon-box clichés, zero hollow buzzwords, zero uniform fade-up soup.
