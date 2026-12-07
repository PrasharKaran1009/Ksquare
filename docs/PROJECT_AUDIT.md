# KSquare — Initial Codebase Audit

**Audit Date:** 2026-12-07  
**Repository:** `KSquare` (`https://github.com/PrasharKaran1009/Ksquare.git`)  
**Branch / Base Commit:** `main` @ `e43f985` (+ 4 modified uncommitted files in working tree)  
**Audit Scope:** Full recursive inspection of all tracked and untracked workspace files (excluding `.git/`).

---

## 1. Project Overview

**KSquare** (v2.0.0) is a zero-dependency, portable AI engineering intelligence framework distributed via npm/npx (`npx github:PrasharKaran1009/Ksquare`). It injects a project-agnostic Markdown protocol suite (`ksquare/`) and a root routing pointer (`AGENTS.md`) into target repositories so AI coding agents (Antigravity, Claude Code, Cursor, GitHub Copilot) follow disciplined architecture, verification, boundary, and independent-review workflows while maintaining living project state in `blueprints/`.

This repository contains **no web frontend, no HTTP API server, and no database**. It is a Node.js CLI installer paired with Markdown engineering protocols and templates.

---

## 2. Actual Technology Stack & Runtime Versions

| Layer | Technology | Observed Version / Details | Source |
| :--- | :--- | :--- | :--- |
| **Runtime** | Node.js (CommonJS) | Local host `v24.13.0` (`npm 11.6.2`); no `engines` constraint in `package.json` | `bin/ksquare.js`, `package.json` |
| **Dependencies** | Zero runtime / dev dependencies | Uses Node built-ins `fs` and `path` only | `bin/ksquare.js:3-4`, `package.json` |
| **Distribution** | npm CLI binary (`ksquare`) | Exposed via `"bin": { "ksquare": "./bin/ksquare.js" }` | `package.json:6-8` |
| **Protocol Engine** | Markdown specifications | 5 core files in `ksquare/` | `ksquare/*.md` |
| **Testing / CI** | None configured | No `tests/`, no `scripts` in `package.json`, no `.github/workflows/` | `package.json`, root scan |

---

## 3. Repository Structure (Initial State)

```text
c:\Users\karan\Desktop\Knot\
├── .gitignore            (5 lines; ignores node_modules/, .DS_Store, Thumbs.db, research_out/)
├── AGENTS.md             (6 lines; modified uncommitted — contains duplicate line)
├── README.md             (148 lines; modified uncommitted — contains duplicate item #4)
├── package.json          (16 lines; v2.0.0; no scripts, no files allowlist, no engines)
├── ks.txt                (205 lines / 12.5 KB; TRACKED in git; post-mortem from unrelated repo "Knotfolio v2.0")
├── bin/
│   └── ksquare.js        (81 lines; modified uncommitted; monolithic CLI installer script)
├── ksquare/
│   ├── KSQUARE.md        (208 lines / 24.4 KB; modified uncommitted — severely duplicated)
│   ├── intake.md         (97 lines; initialization protocol)
│   ├── review.md         (120 lines; task-level independent review protocol)
│   ├── scan.md           (140 lines; read-only system audit protocol)
│   └── templates.md      (298 lines; Markdown blueprint templates)
└── research_out/         (gitignored; 4 local research reports from framework design)
```

---

## 4. Current Architecture & Data Flow

1. **Installation Flow (`bin/ksquare.js`)**:
   - Invoked directly via `node bin/ksquare.js` or `npx github:PrasharKaran1009/Ksquare`.
   - Reads `process.cwd()` as `targetDir` and `path.resolve(__dirname, '..')` as `sourceDir`.
   - Recursively copies `sourceDir/ksquare` $\rightarrow$ `targetDir/ksquare`.
   - Writes or appends a hardcoded `AGENTS.md` string literal to `targetDir/AGENTS.md`.
   - Appends `ksquare/` to `targetDir/.gitignore` if substring `'ksquare/'` is absent.
2. **Agent Runtime Flow (Target Project)**:
   - Host AI agent auto-loads `AGENTS.md`.
   - Trivial queries exit immediately with zero blueprint reads.
   - Code/feature tasks read `blueprints/status.md` and (for non-trivial tasks) `ksquare/KSQUARE.md`.
   - Explicit commands (`KSquare: init`, `KSquare: scan`, `KSquare: review`) dispatch from `ksquare/KSQUARE.md` to `intake.md`, `scan.md`, `review.md`, and `templates.md`.
3. **API & Database Architecture**:
   - **Not applicable.** Neither an API layer nor a database exists in this codebase.

---

## 5. Existing vs. Incomplete Features

* **Existing (Functional)**:
  - Zero-install CLI distribution via `bin/ksquare.js` and `package.json`.
  - Complete V2 protocol suite (`KSQUARE.md`, `intake.md`, `scan.md`, `review.md`, `templates.md`).
  - Two-tier separation keeping `ksquare/` gitignored in target repos while `blueprints/` stays committed.
* **Incomplete / Missing**:
  - Uncommitted V2 polish changes in 4 files are corrupted by duplicated sections.
  - No automated test suite or protocol integrity validator in the repository.
  - No CLI flags (`--help`, `--version`, `--dry-run`) or modular separation for testing.
  - No `LICENSE` file despite MIT declarations in `README.md` and `package.json`.
  - No `docs/` directory or architecture diagrams.

---

## 6. Audit Findings (Classified by Severity)

### CRITICAL

#### C-1. Severe Merge/Append Duplication in 4 Uncommitted Core Files
* **Affected Files**:
  - `ksquare/KSQUARE.md` (lines 1–208): Every section (intro, 7 lenses, Low/Medium/High proportionality, Core Operating Rules, Invocation Commands, Routine Workflow, Algorithm Workflow) is duplicated back-to-back. Line 68 states *"these 15 rules:"* followed immediately on line 69 by *"these 12 rules:"*, then lists rules 1–15 (lines 71–99) followed immediately by rules 1–12 (lines 100–120).
  - `AGENTS.md` (lines 4–5): Duplicate bullet line for code/feature changes (one omitting `surgical changes`, one including it).
  - `bin/ksquare.js` (lines 43–44): Same duplicate line embedded inside `agentsContent`.
  - `README.md` (lines 56–61): Two consecutive numbered `4.` entries describing overlapping capabilities.
* **Impact**: Breaks rule clarity, doubles prompt token usage in `KSQUARE.md` (~24.4 KB instead of ~10.7 KB), introduces contradictory rule numbers (`Rule 9` vs `Rule 14`/`15` vs `Rule 11`/`12`), and would ship broken instructions if committed.

---

### HIGH

#### H-1. Destructive Overwrite of Custom User `AGENTS.md` During Upgrade
* **Affected File**: `bin/ksquare.js:52-59`
* **Evidence**:
  ```js
  if (!existing.includes('KSquare') && !existing.includes('KNOT')) {
    fs.appendFileSync(agentsDest, '\n' + agentsContent, 'utf8');
  } else {
    fs.writeFileSync(agentsDest, agentsContent, 'utf8');
  }
  ```
* **Impact**: If a user has an existing custom `AGENTS.md` to which KSquare previously appended its block, re-running `npx` to upgrade KSquare triggers the `else` branch and **silently overwrites the entire file**, destroying all user-authored project instructions.

#### H-2. Missing Self-Installation Guard in CLI Installer
* **Affected File**: `bin/ksquare.js:7-9, 30-36, 63-75`
* **Evidence**: `targetDir = process.cwd()` and `sourceDir = path.resolve(__dirname, '..')` are never compared.
* **Impact**: Running `node bin/ksquare.js` inside the KSquare source repository copies files onto themselves and appends `ksquare/` to the source repository's own `.gitignore` (re-introducing the packaging regression previously fixed in commit `d1563aa`).

#### H-3. Silent False-Success When `ksquare/` Source Directory Is Missing
* **Affected File**: `bin/ksquare.js:33-36, 77`
* **Evidence**: `if (fs.existsSync(ksquareSource))` silently skips copying if missing and still logs `KSquare is ready!` with exit code `0`.
* **Impact**: Misleading success reporting violates KSquare's own Rule 5 (observable verification).

#### H-4. Zero Automated Tests or Integrity Checks
* **Affected Files**: `package.json`, repository root
* **Evidence**: No `"scripts"` entry in `package.json`; no test files anywhere in the repository.
* **Impact**: Regressions such as duplicated sections, `AGENTS.md` drift, broken CLI upgrades, or core-rule leakage go completely undetected.

#### H-5. Missing `package.json` `"files"` Allowlist Leaks Unrelated Files Into `npx` Distribution
* **Affected Files**: `package.json`, `ks.txt`
* **Evidence**: `package.json` defines no `"files"` array, and `ks.txt` (a 12.5 KB personal post-mortem for an unrelated project, `Knotfolio v2.0`) is tracked in Git (`e43f985`).
* **Impact**: Every `npx github:PrasharKaran1009/Ksquare` invocation packages and downloads `ks.txt` (and any future `docs/` or tests) unnecessarily.

---

### MEDIUM

#### M-1. Single-Source-of-Truth Drift Between Root `AGENTS.md` and `bin/ksquare.js`
* **Affected Files**: `AGENTS.md`, `bin/ksquare.js:40-46`
* **Evidence**: The `AGENTS.md` template text is manually duplicated as a hardcoded string in `bin/ksquare.js` rather than centralized and verified by tests.

#### M-2. Unanchored Substring Check for `.gitignore` Detection
* **Affected File**: `bin/ksquare.js:68`
* **Evidence**: `if (!currentIgnore.includes('ksquare/'))` matches commented lines (`# ksquare/`) or unrelated paths (`my-ksquare/`).
* **Impact**: Can fail to ignore `ksquare/` when a comment or similar path already exists in `.gitignore`.

#### M-3. Broken Nested Markdown Code Fences in Protocol Templates
* **Affected Files**: `ksquare/templates.md:64-98` (inner ` ``` ` at lines 70–72 inside outer ` ```markdown `) and `ksquare/review.md:47-72` (inner ` ```diff ` and ` ``` ` inside outer ` ```markdown `).
* **Impact**: Standard CommonMark / GitHub Flavored Markdown parsers close the outer code block prematurely, breaking readability on GitHub and in IDEs.

#### M-4. Untestable Monolithic CLI Script
* **Affected File**: `bin/ksquare.js`
* **Evidence**: All file I/O executes immediately at top-level module evaluation, preventing unit tests from importing functions without spawning child processes.

#### M-5. Tracked Unrelated Scratch File (`ks.txt`) in Repository Root
* **Affected File**: `ks.txt` (tracked since commit `e43f985`)
* **Evidence**: Contains project-specific post-mortem notes for `Knotfolio v2.0` (Next.js 15 / React 19 / SVG cover bugs).
* **Impact**: Clutters root directory of a project-agnostic framework. *(Preserved on disk per non-destructive audit rules; recommended for human-approved removal via `git rm ks.txt`.)*

---

### LOW

#### L-1. Missing `LICENSE` File
* **Affected Files**: Root directory, `package.json:15`, `README.md:7, 148`
* **Evidence**: MIT license is declared in `package.json` and `README.md`, but no `LICENSE` file exists in the repository.

#### L-2. Missing `"engines"` Field in `package.json`
* **Affected File**: `package.json`
* **Evidence**: No minimum Node.js version declared (`fs.mkdirSync(..., { recursive: true })` and `node:test` require modern Node LTS).

#### L-3. No Structured `docs/` Folder or Architecture Diagrams
* **Affected Files**: Repository root
* **Evidence**: Only an ASCII tree exists in `README.md`; no formal architecture document, Mermaid source, rendered SVG diagram, design decision log, or roadmap exists.

---

### INFORMATIONAL

#### I-1. Security Posture
* No hardcoded secrets, API keys, credentials, or external network calls exist anywhere in `bin/ksquare.js` or `ksquare/*.md`.
* `copyFolderSync` in `bin/ksquare.js:14-27` uses `fs.lstatSync` to detect directories, which avoids infinite symlink directory loops, though explicitly ignoring symlinks during copy is safer.

#### I-2. Performance Posture
* CLI installer copies 5 small Markdown files (<50 KB total) synchronously in <20 ms. Synchronous `fs` operations are completely appropriate for a one-shot CLI tool; adding async complexity is unnecessary.

---

## 7. Prioritized Improvement Plan

| Priority | Action | Target Files | Risk |
| :--- | :--- | :--- | :--- |
| **P0** | Deduplicate corrupted working tree files and restore clean 12-rule `KSQUARE.md` | `ksquare/KSQUARE.md`, `AGENTS.md`, `README.md` | Low (restores intended V2) |
| **P1** | Extract modular installer (`lib/installer.js`) with bounded `AGENTS.md` markers, self-install guard, missing-source error, symlink safety, line-anchored `.gitignore` regex, and CLI flags (`--help`, `--version`, `--dry-run`) | `lib/installer.js`, `bin/ksquare.js` | Low (backward-compatible CLI) |
| **P1** | Add zero-dependency automated test suite (`node:test`) and core integrity validator + `package.json` `scripts`, `files`, `engines` | `tests/*.test.js`, `scripts/validate-core.js`, `package.json` | Low (additive) |
| **P2** | Fix broken nested Markdown fences in protocol files & add `LICENSE` | `ksquare/templates.md`, `ksquare/review.md`, `LICENSE` | Low |
| **P2** | Produce full `docs/` suite, Mermaid diagram, rendered SVG diagram, and updated `README.md` | `docs/*`, `README.md` | Low |
| **P3** | Flag `ks.txt` for explicit human removal (`git rm ks.txt`) without deleting it unilaterally | `docs/FINAL_ENGINEERING_REPORT.md` | Zero (non-destructive) |
