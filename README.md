# KSquare (V2)
### Portable AI Engineering Intelligence Framework
*Guide existing AI coding agents to investigate before assuming, make surgical changes, verify with observable evidence, and maintain auditable living blueprints.*

---

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node.js >= 18](https://img.shields.io/badge/Node.js-%3E%3D18-339933)](package.json)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-brightgreen)](package.json)
[![Multi-Agent Ready](https://img.shields.io/badge/Agents-Antigravity%20%7C%20Claude%20Code%20%7C%20Cursor%20%7C%20Copilot-8A2BE2)](https://github.com/PrasharKaran1009/Ksquare)

---

## The Problem

Frontier AI models hold deep engineering knowledge, yet inside real repositories they often behave like rushed junior developers:
- Implementing before reading existing code or clarifying ambiguities.
- Making drive-by refactors and unrelated formatting edits outside the requested scope.
- Fabricating missing creative assets, datasets, or credentials with procedural hacks.
- Treating a command's `exit code 0` as proof of correctness without inspecting observable output.
- Over-engineering prototypes and under-engineering high-impact boundaries.
- Grading their own work inside the same biased conversation context.

**KSquare V2** addresses these failure modes without replacing your coding agent, requiring paid APIs, or adding external runtime dependencies.

---

## Architecture

![KSquare V2 System Architecture](docs/architecture.svg)

KSquare separates **CLI distribution**, the **universal protocol engine** (`ksquare/`, gitignored in target projects), and **living project state** (`blueprints/`, committed to Git). At runtime, the host AI coding agent auto-loads `AGENTS.md`, answering trivial queries directly while routing feature work and explicit commands (`KSquare: init`, `KSquare: audit`, `KSquare: iterate`, `KSquare: scan`, `KSquare: review`) to the appropriate protocol.

- Full architecture breakdown: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- Mermaid source diagram: [docs/architecture.mmd](docs/architecture.mmd)
- Design decisions & trade-offs: [docs/DESIGN_DECISIONS.md](docs/DESIGN_DECISIONS.md)

---

## Key Capabilities (V2)

1. **Interactive Co-Design & Project Context (`ksquare/intake.md`)**:
   - *Brand-New Projects*: Open co-design conversation absorbing your ideas, references, and goals, pushing back on weak assumptions, designing Day-1 architecture against all **10 Engineering Quality Pillars**, and locking measurable expectations before coding begins.
   - *Existing Projects*: Pre-flight diagnostics discovering stack, stage (`prototype` vs. `production`), scale targets, external boundaries, and existing tooling.
2. **10-Pillar Deep Codebase Overhaul (`ksquare/audit.md`)**:
   `KSquare: audit` runs a full 15-phase discovery, Mermaid/SVG diagram generation, safe incremental hardening across the **10 Engineering Quality Pillars** (clean folder structure, business logic/UI separation, verified dead/duplicate removal, naming consistency, error handling & logging, env/secret separation, reusable modularity, state management, codebase docs, scalable APIs), testing, and final engineering report.
3. **Closed-Loop Ratchet Iteration (`ksquare/iterate.md`)**:
   `KSquare: iterate` synthesizes **Ralph Loop** (disk-as-memory + backpressure), **Karpathy’s AutoResearch** (immutable evaluator + keep-or-revert ratchet + `blueprints/iterations.tsv`), and **Anthropic’s Evaluator-Optimizer** pattern—iterating with surgical changes until locked expectations are met without reward hacking.
4. **Decision Intelligence, Surgical Changes & Observable Evidence (`ksquare/KSQUARE.md`)**:
   - **Process Proportionality**: 7-question check + Low/Medium/High reversibility tiers (zero ceremony for trivial fixes; ADRs for high-impact boundaries).
   - **Rule 4 (Surgical Changes)** *(inspired by Andrej Karpathy's LLM coding guidelines)*: Modify only what the task requires; no drive-by refactors or unrelated reformatting; every changed line traces to the request.
   - **Rule 5 (Observable Evidence)**, **Rule 9 (Bounded Recovery)**, **Rule 11 (Stop-or-Ask / Anti-Asset-Fabrication)**, & **Rule 12 (Anti-Reward-Hacking)**.
5. **Independent Task-Level Review (`ksquare/review.md`)**:
   `KSquare: review` audits diffs, test logs, and the Definition of Done across 8 dimensions in a fresh, read-only subagent (Mode A) or standalone copy-paste review packet (Mode B).
6. **Fast Read-Only Audits & Condition-Keyed Lessons (`ksquare/scan.md`, `blueprints/lessons.md`)**:
   `KSquare: scan` verifies drift, core leakage, and test integrity with 4 strict status states; `blueprints/lessons.md` records condition-keyed failures (`Trigger -> Root Cause -> Fix`) with human-gated core promotion.

---

## Prerequisites & Installation

* **Prerequisite**: Node.js `>= 18.0.0` (zero third-party dependencies).

Run in **any target project directory**:

```bash
npx github:PrasharKaran1009/Ksquare
```

Or install globally:

```bash
npm install -g github:PrasharKaran1009/Ksquare
ksquare
```

### Updating an Existing Project (Old KSquare v1 / v2 $\rightarrow$ Latest)

Already using an older version of KSquare inside a project? Run this one-liner from your project root to pull the latest version from GitHub and update cleanly:

```bash
npx --yes --prefer-online github:PrasharKaran1009/Ksquare update
```

*(If installed globally: `npm install -g github:PrasharKaran1009/Ksquare && ksquare update`)*

Preview what will change first without touching any files:

```bash
npx --yes --prefer-online github:PrasharKaran1009/Ksquare update --dry-run
```

**What `update` guarantees:**
- Syncs the latest 7 engine files into `ksquare/` and writes `ksquare/.ksquare-version`.
- Removes stale/deprecated files left over from older `ksquare/` versions.
- Updates only the bounded `<!-- KSQUARE:START/END -->` block in `AGENTS.md` (custom user rules stay intact; legacy v1 `AGENTS.md` migrates automatically).
- **Never touches your `blueprints/` directory**—all project history, ADRs, lessons, and tasks remain untouched.

### CLI Options

```text
ksquare [update] [options]

Commands:
  update               Update an existing KSquare installation cleanly (prunes stale engine files, preserves blueprints/)

Options:
  -u, --update         Same as the 'update' command
  -t, --target <dir>   Target project directory (defaults to current working directory)
      --dry-run        Preview actions without writing any files
  -v, --version        Print version number
  -h, --help           Show help message
```

### What Installation Does
1. Copies the 7 universal engine files into `ksquare/` (refuses self-installation into KSquare's own repo and skips symlinks).
2. Creates or non-destructively updates `AGENTS.md` using `<!-- KSQUARE:START -->` / `<!-- KSQUARE:END -->` markers so custom user rules are never overwritten.
3. Appends a line-anchored `ksquare/` entry to `.gitignore` if not already present.

---

## The Five Invocation Commands

| Command | Purpose | Writes To |
| :--- | :--- | :--- |
| `KSquare: init` | New-project Co-Design chat (10 Pillars + locked metrics) OR existing-repo quick onboarding | `blueprints/` |
| `KSquare: audit` | Full 15-phase codebase audit, Mermaid/SVG diagram, 10-Pillar safe refactoring, tests, final report | `docs/`, refactored code, `blueprints/status.md` |
| `KSquare: iterate` | Closed-loop ratchet (`diagnose/search -> surgical edit -> locked eval -> KEEP/REVERT`) | Scoped code, `blueprints/iterations.tsv`, `lessons.md` |
| `KSquare: scan` | Fast, strictly read-only health check (drift, core leakage, test integrity, 4 status states) | `blueprints/scan_report.md` only |
| `KSquare: review` | Task-level independent review against Definition of Done (Mode A subagent or Mode B packet) | Read-only (report in chat) |

---

## Repository Structure

```text
Ksquare/
├── bin/ksquare.js             # Thin CLI entrypoint (--help, --version, --dry-run, --target)
├── lib/installer.js           # Zero-dependency installer module (safe copy, marker sync, gitignore)
├── ksquare/                   # Universal project-agnostic engine (copied into target repos)
│   ├── KSQUARE.md             # 7 lenses, 7-Q check, proportionality, 12 core operating rules
│   ├── intake.md              # KSquare: init (Co-Design for new repos / quick onboard for existing)
│   ├── audit.md               # KSquare: audit (10 Engineering Pillars + 15-phase overhaul)
│   ├── iterate.md             # KSquare: iterate (Closed-loop ratchet: Ralph + AutoResearch + Eval-Opt)
│   ├── scan.md                # KSquare: scan read-only audit protocol
│   ├── review.md              # KSquare: review independent review protocol
│   └── templates.md           # 10 canonical blueprint & ledger templates
├── scripts/validate-core.js   # Protocol integrity validator
├── tests/                     # Built-in node:test unit & integration suite
│   ├── installer.test.js
│   └── core-integrity.test.js
├── docs/                      # Audit, architecture, diagrams (mmd + svg), design decisions, roadmap
├── AGENTS.md                  # Canonical bounded routing pointer
├── LICENSE                    # MIT License
└── package.json               # Package manifest with strict "files" allowlist
```

---

## Development & Testing

No `npm install` is required (zero dependencies). Run the full verification suite locally:

```bash
npm run validate   # Runs 34 protocol integrity checks (scripts/validate-core.js)
npm test           # Runs Node built-in test runner (tests/*.test.js)
npm run check      # Runs both validate and test
```

To inspect exact files included in the `npx` distribution tarball:

```bash
npm pack --dry-run
```

---

## Cross-Agent Compatibility & Optional Integrations

- **Google Antigravity / Gemini**: Auto-loads `AGENTS.md`; supports isolated Mode A subagent reviews.
- **Claude Code**: Reads `AGENTS.md` / `CLAUDE.md`; supports isolated subagent reviews.
- **Cursor / GitHub Copilot**: Reads root `AGENTS.md`; uses Mode B standalone review packets where isolated subagents are unavailable.

*Optional enhancements*: Local LSP/code-navigation tools (e.g., Serena MCP) or headless browser verifiers pair cleanly with KSquare but are never required.

---

## Known Limitations

- **Probabilistic Enforcement**: KSquare operates through Markdown protocols and Git-committed blueprints; it cannot technically block an agent from ignoring a rule without host-level permissions or Git hooks.
- **Host-Dependent Review Isolation**: Mode A automatic isolated review requires a host supporting subagents; single-session hosts fall back honestly to Mode B copy-paste packets.
- **Empirical Pilot Pending**: Controlled multi-domain benchmarks (Vanilla vs. V1 vs. V2) are planned on the roadmap ([docs/ROADMAP.md](docs/ROADMAP.md)) and have not yet been executed.

---

## Documentation Index

- [docs/PROJECT_AUDIT.md](docs/PROJECT_AUDIT.md) — Initial codebase audit and severity-classified findings
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — Discovered architecture, modules, and data flows
- [docs/DESIGN_DECISIONS.md](docs/DESIGN_DECISIONS.md) — Technical decisions and trade-offs
- [docs/DEVELOPMENT_LOG.md](docs/DEVELOPMENT_LOG.md) — Refactoring and hardening changelog
- [docs/ROADMAP.md](docs/ROADMAP.md) — Prioritized next milestones
- [docs/FINAL_ENGINEERING_REPORT.md](docs/FINAL_ENGINEERING_REPORT.md) — Final engineering verification report

---

## License

[MIT License](LICENSE) © 2026 [Karan Prashar](https://github.com/PrasharKaran1009)
