# webdesign-Endgame

**Studio-grade Agent Skill & Creative Web Engineering System** for building visually extraordinary, human-crafted, motion-rich, interactive, 3D, WebGL, Canvas, and editorial websites — in **English** and **Persian/RTL**.

> *Be ambitious in design. Be precise in engineering. Be exceptional in execution.*

### By the Numbers

Built by distilling **300** high-craft design, motion, shader, and interaction techniques across **12** specialized categories — researched and extracted from **7** leading design platforms and **15** studio-grade benchmark projects (including **7** full end-to-end technical teardowns), organized into **4** architectural rendering tiers and **12** studio color directions, and packaged natively for **6** major AI coding agents.

Currently **live in 2 active production projects** and **tested & validated across multiple local builds** with proven visual and experiential results.

---

## What's Inside

- **Interactive Mode Selection Gate (`Auto Studio Mode` vs. `Manual Selection Mode`):**
  - **Auto:** AI selects the optimal Architectural Tier (1–4), art direction, Signature Centerpiece, and Visual Budget automatically.
  - **Manual:** Clean, strictly numbered 4-step funnel (Brief + Tier with AI recommendation + Scope/Budget → 12 Categories split cleanly into compact blocks → Tier-filtered numbered technique shortlist → Final Supplementary Notes card for custom brand colors, fonts, copy tone, or links → Build).
- **Anti-AI-Slop Manifesto (`references/anti-ai-slop-manifesto.md`):** Concrete rules banning generic AI dark-slate/purple neon glows, cookie-cutter SaaS layouts, emoji UI, repetitive icon boxes, hollow buzzwords, fake stats, and monotonous fade-ups.
- **300-Technique Master Library (`references/techniques-library.md`):** 12 categories spanning Scroll, Transitions, Cursor, 3D/Spatial, Shaders/Lighting, Optical Typography, Micro-Interactions, Particles, Live Data, Sound/Accessibility, Layouts, and Surfaces — equipped with a **Quick Line Index** for zero-script lazy line-range reading (~78% token savings).
- **15 Studio Case Studies & 7 Reference Sources (`references/case-studies-and-sources.md`):** Code-inspected architectures (Umbra, Lucent, Liberty, Vibetyper, Alpha.Project, Easylog, Hot Slice) + studio benchmarks.
- **Adaptive Color System, Optical Typography, Scaling & Persian/RTL Craft (`references/color-typography-and-rtl.md`):** **12 studio reference color directions** used as discipline archetypes (not a rigid menu — the AI adapts them, **synthesizes bespoke brand palettes on demand**, or applies user-supplied brand colors from Step D), plus `font-stretch`, `text-box: trim-both`, `--u`/tiered `rem` scaling, `100lvh`/`100dvh` mobile lift, and strict Persian cursive/RTL motion rules.
- **Canvas 2D, Raw WebGL/GLSL, Three.js & Performance Manual (`references/shaders-3d-and-canvas.md`):** 4K zero-video crop-zoom, time-decaying brush masks, canvas-sampled real glass, Metal-safe GLSL, Camera Rigs, Fritsch–Carlson felt-speed splines, N8AO/AgX, and adaptive resolution + 30fps idle throttling.

---

## Repository Structure

```text
webdesign-Endgame/
├── README.md
├── LICENSE
├── package.json                              # Zero-dependency npx CLI installer metadata
├── bin/cli.mjs                               # One-command interactive & flag-based installer
├── references/                               # Shared source-of-truth manuals (5 files)
│   ├── anti-ai-slop-manifesto.md
│   ├── techniques-library.md
│   ├── case-studies-and-sources.md
│   ├── color-typography-and-rtl.md
│   └── shaders-3d-and-canvas.md
└── platforms/                                # Self-contained drop-in installs per AI agent
    ├── antigravity/webdesign-endgame/        # Antigravity Skill (SKILL.md + references/)
    ├── claude-code/webdesign-endgame/        # Claude Code Skill (SKILL.md + references/)
    ├── codex/
    │   ├── webdesign-endgame/                # OpenAI Codex Skill (SKILL.md + references/)
    │   └── AGENTS.md                         # Optional drop-in AGENTS.md trigger
    ├── cursor/
    │   ├── webdesign-endgame/                # Cursor Skill (SKILL.md + references/)
    │   └── webdesign-endgame.mdc             # Cursor Rule (.cursor/rules/)
    ├── gemini-cli/
    │   ├── webdesign-endgame/                # Gemini CLI Skill (SKILL.md + references/)
    │   └── GEMINI.md                         # Optional drop-in GEMINI.md trigger
    └── windsurf-and-copilot/
        ├── windsurf-rule.md                  # Windsurf Rule (.windsurf/rules/)
        └── copilot-instructions.md           # GitHub Copilot (.github/copilot-instructions.md)
```

---

## One-Command CLI Install (Recommended)

Works on **Windows, macOS, and Linux** with zero dependencies (Node.js 18+):

```bash
# Interactive installer (pick your AI platform & scope)
npx --allow-git=all github:Armanman33/webdesign-Endgame-skill

# Direct install examples (non-interactive)
npx --allow-git=all github:Armanman33/webdesign-Endgame-skill --platform antigravity
npx --allow-git=all github:Armanman33/webdesign-Endgame-skill --platform claude-code
npx --allow-git=all github:Armanman33/webdesign-Endgame-skill --platform codex,cursor --scope project
npx --allow-git=all github:Armanman33/webdesign-Endgame-skill --all --scope project
```

*(Note: `--allow-git=all` ensures compatibility with `npm 12+`. On older npm versions you can omit `--allow-git=all`. Supports `--dry-run`, `--target <dir>`, and never overwrites existing `AGENTS.md`, `GEMINI.md`, or `copilot-instructions.md` unless `--force` is passed.)*

---

## Manual Installation by AI Platform

### 1. Google Antigravity
Copy `platforms/antigravity/webdesign-endgame` into your global skills directory (or `.agents/skills/` inside a project):
- **Windows:** `C:\Users\<USER>\.gemini\config\skills\webdesign-endgame\`
- **macOS / Linux:** `~/.gemini/config/skills/webdesign-endgame/`

### 2. Claude Code
Copy `platforms/claude-code/webdesign-endgame` into:
- **Global:** `~/.claude/skills/webdesign-endgame/`
- **Project:** `.claude/skills/webdesign-endgame/`

### 3. OpenAI Codex (CLI / App)
Copy `platforms/codex/webdesign-endgame` into:
- **Global:** `~/.codex/skills/webdesign-endgame/`
- **Project:** `.agents/skills/webdesign-endgame/`
- *(Optional)* Copy `platforms/codex/AGENTS.md` to your project root.

### 4. Cursor
- Copy `platforms/cursor/webdesign-endgame` into `.cursor/skills/webdesign-endgame/` (or `~/.cursor/skills/webdesign-endgame/`).
- Copy `platforms/cursor/webdesign-endgame.mdc` into `.cursor/rules/webdesign-endgame.mdc`.

### 5. Gemini CLI
- Copy `platforms/gemini-cli/webdesign-endgame` into `~/.gemini/skills/webdesign-endgame/` (or `.gemini/skills/webdesign-endgame/`).
- *(Optional)* Copy `platforms/gemini-cli/GEMINI.md` to your project root.

### 6. Windsurf & GitHub Copilot
- **Windsurf:** Copy `platforms/windsurf-and-copilot/windsurf-rule.md` to `.windsurf/rules/webdesign-endgame.md` and copy `references/` to `references/` in your workspace.
- **GitHub Copilot:** Copy `platforms/windsurf-and-copilot/copilot-instructions.md` to `.github/copilot-instructions.md` and copy `platforms/antigravity/webdesign-endgame` (or `references/`) into `.github/skills/webdesign-endgame/`.

---

## Usage in Chat

In any supported AI agent, start a conversation with:

**English:**
> Using `webdesign-Endgame`, design and build a website for [your product / brand].

**Persian:**
> با مهارت `webdesign-Endgame` یک وب‌سایت برای [محصول یا برند شما] طراحی و پیاده‌سازی کن.

*(The technical YAML skill identifier is lowercase `webdesign-endgame` for full cross-platform spec compatibility, while calling either `webdesign-Endgame` or `webdesign-endgame` activates the skill immediately.)*

---

## Credits & License

Created and credited to **Hamid Reza Bayat**.

Licensed under the [MIT License](./LICENSE).
