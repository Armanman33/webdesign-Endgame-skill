#!/usr/bin/env node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import readline from "node:readline/promises";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PKG_ROOT = path.resolve(__dirname, "..");
const PKG_JSON = JSON.parse(fs.readFileSync(path.join(PKG_ROOT, "package.json"), "utf8"));

const PLATFORMS = [
  {
    id: "antigravity",
    label: "Google Antigravity",
    defaultScope: "global",
    supportsGlobal: true,
    install(scope, baseDir, opts) {
      const dest =
        scope === "global"
          ? path.join(baseDir, ".gemini", "config", "skills", "webdesign-endgame")
          : path.join(baseDir, ".agents", "skills", "webdesign-endgame");
      return [copyDir(path.join(PKG_ROOT, "platforms", "antigravity", "webdesign-endgame"), dest, opts)];
    },
  },
  {
    id: "claude-code",
    label: "Claude Code",
    defaultScope: "global",
    supportsGlobal: true,
    install(scope, baseDir, opts) {
      const dest =
        scope === "global"
          ? path.join(baseDir, ".claude", "skills", "webdesign-endgame")
          : path.join(baseDir, ".claude", "skills", "webdesign-endgame");
      return [copyDir(path.join(PKG_ROOT, "platforms", "claude-code", "webdesign-endgame"), dest, opts)];
    },
  },
  {
    id: "codex",
    label: "OpenAI Codex (CLI / App)",
    defaultScope: "global",
    supportsGlobal: true,
    install(scope, baseDir, opts) {
      const ops = [];
      const skillDest =
        scope === "global"
          ? path.join(baseDir, ".codex", "skills", "webdesign-endgame")
          : path.join(baseDir, ".agents", "skills", "webdesign-endgame");
      ops.push(copyDir(path.join(PKG_ROOT, "platforms", "codex", "webdesign-endgame"), skillDest, opts));
      if (scope === "project") {
        ops.push(
          copyFileSafe(
            path.join(PKG_ROOT, "platforms", "codex", "AGENTS.md"),
            path.join(baseDir, "AGENTS.md"),
            opts,
          ),
        );
      }
      return ops;
    },
  },
  {
    id: "cursor",
    label: "Cursor",
    defaultScope: "project",
    supportsGlobal: true,
    install(scope, baseDir, opts) {
      const ops = [];
      const skillDest = path.join(baseDir, ".cursor", "skills", "webdesign-endgame");
      ops.push(copyDir(path.join(PKG_ROOT, "platforms", "cursor", "webdesign-endgame"), skillDest, opts));
      if (scope === "project") {
        ops.push(
          copyFile(
            path.join(PKG_ROOT, "platforms", "cursor", "webdesign-endgame.mdc"),
            path.join(baseDir, ".cursor", "rules", "webdesign-endgame.mdc"),
            opts,
          ),
        );
      }
      return ops;
    },
  },
  {
    id: "gemini-cli",
    label: "Gemini CLI",
    defaultScope: "global",
    supportsGlobal: true,
    install(scope, baseDir, opts) {
      const ops = [];
      const skillDest = path.join(baseDir, ".gemini", "skills", "webdesign-endgame");
      ops.push(copyDir(path.join(PKG_ROOT, "platforms", "gemini-cli", "webdesign-endgame"), skillDest, opts));
      if (scope === "project") {
        ops.push(
          copyFileSafe(
            path.join(PKG_ROOT, "platforms", "gemini-cli", "GEMINI.md"),
            path.join(baseDir, "GEMINI.md"),
            opts,
          ),
        );
      }
      return ops;
    },
  },
  {
    id: "windsurf",
    label: "Windsurf (project only)",
    defaultScope: "project",
    supportsGlobal: false,
    install(_scope, baseDir, opts) {
      return [
        copyFile(
          path.join(PKG_ROOT, "platforms", "windsurf-and-copilot", "windsurf-rule.md"),
          path.join(baseDir, ".windsurf", "rules", "webdesign-endgame.md"),
          opts,
        ),
        copyDir(
          path.join(PKG_ROOT, "references"),
          path.join(baseDir, "references"),
          opts,
        ),
      ];
    },
  },
  {
    id: "copilot",
    label: "GitHub Copilot (project only)",
    defaultScope: "project",
    supportsGlobal: false,
    install(_scope, baseDir, opts) {
      return [
        copyFileSafe(
          path.join(PKG_ROOT, "platforms", "windsurf-and-copilot", "copilot-instructions.md"),
          path.join(baseDir, ".github", "copilot-instructions.md"),
          opts,
        ),
        copyDir(
          path.join(PKG_ROOT, "references"),
          path.join(baseDir, ".github", "skills", "webdesign-endgame", "references"),
          opts,
        ),
      ];
    },
  },
];

function copyDir(src, dest, opts) {
  if (!opts.dryRun) {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.cpSync(src, dest, { recursive: true, force: true });
  }
  return { status: opts.dryRun ? "dry-run" : "installed", dest };
}

function copyFile(src, dest, opts) {
  if (!opts.dryRun) {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
  return { status: opts.dryRun ? "dry-run" : "installed", dest };
}

function copyFileSafe(src, dest, opts) {
  if (fs.existsSync(dest) && !opts.force) {
    const existing = fs.readFileSync(dest, "utf8");
    if (!existing.includes("webdesign-Endgame") && !existing.includes("webdesign-endgame")) {
      return {
        status: "skipped",
        dest,
        note: "already exists (preserved; re-run with --force to overwrite)",
      };
    }
  }
  return copyFile(src, dest, opts);
}

function printHelp() {
  console.log(`
webdesign-Endgame Installer v${PKG_JSON.version}
Studio-grade multi-agent web design & creative engineering skill (English & Persian/RTL)

Usage:
  npx github:Armanman33/webdesign-Endgame-skill [options]

Options:
  -p, --platform <list>   Comma-separated platforms or "all":
                          antigravity, claude-code, codex, cursor,
                          gemini-cli, windsurf, copilot, all
  -s, --scope <scope>     Install scope: global | project
  -t, --target <dir>      Custom base directory (overrides home/cwd)
      --all               Install for all supported platforms
      --force             Overwrite existing AGENTS.md / GEMINI.md / copilot-instructions.md
      --dry-run           Preview destination paths without writing files
  -v, --version           Show version
  -h, --help              Show this help

Examples:
  npx github:Armanman33/webdesign-Endgame-skill
  npx github:Armanman33/webdesign-Endgame-skill --platform antigravity
  npx github:Armanman33/webdesign-Endgame-skill -p claude-code,cursor -s project
  npx github:Armanman33/webdesign-Endgame-skill --all --scope project
`);
}

function parseArgs(argv) {
  const opts = {
    platforms: [],
    scope: null,
    target: null,
    force: false,
    dryRun: false,
    help: false,
    version: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "-h" || a === "--help") {
      opts.help = true;
    } else if (a === "-v" || a === "--version") {
      opts.version = true;
    } else if (a === "--all") {
      opts.platforms = PLATFORMS.map((p) => p.id);
    } else if (a === "--force") {
      opts.force = true;
    } else if (a === "--dry-run") {
      opts.dryRun = true;
    } else if (a === "-p" || a === "--platform") {
      const val = argv[++i];
      if (!val) throw new Error(`Missing value for ${a}`);
      for (const item of val.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean)) {
        if (item === "all") {
          opts.platforms = PLATFORMS.map((p) => p.id);
        } else {
          opts.platforms.push(item);
        }
      }
    } else if (a === "-s" || a === "--scope") {
      const val = argv[++i]?.toLowerCase();
      if (val !== "global" && val !== "project") {
        throw new Error(`Invalid scope "${val}". Use "global" or "project".`);
      }
      opts.scope = val;
    } else if (a === "-t" || a === "--target") {
      const val = argv[++i];
      if (!val) throw new Error(`Missing value for ${a}`);
      opts.target = path.resolve(val);
    } else {
      throw new Error(`Unknown option: ${a}. Run with --help for usage.`);
    }
  }

  opts.platforms = [...new Set(opts.platforms)];
  return opts;
}

async function runInteractive(opts) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const bufferedLines = [];
  let lineIdx = 0;

  if (!process.stdin.isTTY) {
    for await (const line of rl) {
      bufferedLines.push(line);
    }
  }

  const ask = async (promptText) => {
    if (!process.stdin.isTTY) {
      process.stdout.write(promptText);
      const ans = bufferedLines[lineIdx++] ?? "";
      process.stdout.write(`${ans}\n`);
      return ans;
    }
    return rl.question(promptText);
  };

  try {
    console.log(`\n  webdesign-Endgame Installer v${PKG_JSON.version}`);
    console.log("  ─────────────────────────────────────────────\n");
    console.log("  Select AI platform(s) to install for:\n");
    PLATFORMS.forEach((p, idx) => {
      console.log(`    ${idx + 1}. ${p.label} (${p.id})`);
    });
    console.log(`    ${PLATFORMS.length + 1}. All platforms\n`);

    const rawChoice = (await ask("  Enter number(s) separated by commas [1]: ")).trim() || "1";
    const picks = rawChoice.split(",").map((s) => Number(s.trim())).filter((n) => !Number.isNaN(n));

    if (picks.includes(PLATFORMS.length + 1)) {
      opts.platforms = PLATFORMS.map((p) => p.id);
    } else {
      opts.platforms = picks
        .filter((n) => n >= 1 && n <= PLATFORMS.length)
        .map((n) => PLATFORMS[n - 1].id);
    }

    if (opts.platforms.length === 0) {
      throw new Error("No valid platform selected.");
    }

    const anySupportsGlobal = opts.platforms.some(
      (id) => PLATFORMS.find((p) => p.id === id)?.supportsGlobal,
    );

    if (!opts.scope && anySupportsGlobal) {
      console.log("\n  Install scope:");
      console.log("    1. Global (recommended — available in all projects)");
      console.log("    2. Project (inside current working directory)\n");
      const sc = (await ask("  Choose scope [1]: ")).trim() || "1";
      opts.scope = sc === "2" ? "project" : "global";
    }
  } finally {
    rl.close();
  }
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));

  if (opts.help) {
    printHelp();
    return;
  }
  if (opts.version) {
    console.log(`webdesign-endgame-skill v${PKG_JSON.version}`);
    return;
  }

  if (opts.platforms.length === 0) {
    await runInteractive(opts);
  }

  const validIds = new Set(PLATFORMS.map((p) => p.id));
  for (const id of opts.platforms) {
    if (!validIds.has(id)) {
      throw new Error(`Unknown platform "${id}". Valid: ${[...validIds].join(", ")}`);
    }
  }

  console.log(`\nInstalling webdesign-Endgame${opts.dryRun ? " (dry-run)" : ""}...\n`);

  for (const id of opts.platforms) {
    const platform = PLATFORMS.find((p) => p.id === id);
    const scope = platform.supportsGlobal ? (opts.scope ?? platform.defaultScope) : "project";
    const baseDir = opts.target ?? (scope === "global" ? os.homedir() : process.cwd());
    const results = platform.install(scope, baseDir, opts);

    console.log(`  [${platform.label}] (${scope})`);
    for (const r of results) {
      const tag = r.status === "skipped" ? "SKIP" : r.status === "dry-run" ? "PLAN" : "OK  ";
      console.log(`    ${tag} -> ${r.dest}${r.note ? `  (${r.note})` : ""}`);
    }
  }

  console.log(`
Done! Start any chat with:
  EN: Using webdesign-Endgame, design and build a website for [your product].
  FA: با مهارت webdesign-Endgame یک وب‌سایت برای [محصول یا برند شما] طراحی و پیاده‌سازی کن.
`);
}

main().catch((err) => {
  console.error(`\nError: ${err.message}`);
  process.exit(1);
});
