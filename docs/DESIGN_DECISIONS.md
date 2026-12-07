# KSquare — Technical Design Decisions

This document records the rationale and trade-offs behind major engineering decisions in the KSquare repository.

---

## DD-01: Two-Tier Separation (`ksquare/` Gitignored vs. `blueprints/` Committed)

* **Context**: Engineering guidelines must stay portable across projects, while architectural context, scale targets, and audit history belong to each repository.
* **Decision**: Target projects copy the universal engine into `ksquare/` (added to `.gitignore`), while project-specific living state lives in `blueprints/` (committed to Git).
* **Trade-Offs**:
  - *Pros*: Zero framework-file churn in target Git history; instant upgrades via `npx`; `blueprints/` stays self-contained for collaborators.
  - *Cons*: Target repositories require running `npx` (or global `ksquare`) once on a fresh machine to execute `KSquare: init` / `scan` / `review`.

---

## DD-02: Zero External Dependencies & Node Built-in Test Runner

* **Context**: KSquare is executed via `npx github:PrasharKaran1009/Ksquare`. Installing third-party runtime or test packages increases install latency and supply-chain attack surface.
* **Decision**: Use strictly Node.js built-ins (`fs`, `path`, `node:test`, `node:assert/strict`, `node:child_process`) with zero npm dependencies (`"engines": { "node": ">=18.0.0" }`).
* **Trade-Offs**:
  - *Pros*: Sub-second `npx` execution, zero dependency vulnerabilities, deterministic tests with no `npm install` step.
  - *Cons*: CLI argument parsing (`parseCliArgs` in `lib/installer.js`) is maintained manually (acceptable given only 4 simple flags).

---

## DD-03: Bounded Markers (`<!-- KSQUARE:START/END -->`) for `AGENTS.md`

* **Context**: Prior to this audit, `bin/ksquare.js` overwrote the entire `AGENTS.md` whenever it contained the substring `KSquare`, risking destruction of custom user instructions during upgrades.
* **Decision**: Wrap KSquare's pointer block in `<!-- KSQUARE:START -->` and `<!-- KSQUARE:END -->` comments. Re-runs replace only the marked block; legacy standalone KSquare files migrate cleanly; custom `AGENTS.md` files receive an appended block with zero data loss.
* **Trade-Offs**:
  - *Pros*: Safe, idempotent upgrades; zero risk of erasing team rules.
  - *Cons*: Adds two invisible HTML comment lines to `AGENTS.md`.

---

## DD-04: Thin CLI Entrypoint (`bin/ksquare.js`) + Testable Library (`lib/installer.js`)

* **Context**: All installation I/O previously executed at module top-level in `bin/ksquare.js`, preventing direct unit testing and duplicating `AGENTS.md` content.
* **Decision**: Extract pure, testable installation functions and canonical `AGENTS_BLOCK` into `lib/installer.js`, leaving `bin/ksquare.js` as a thin CLI wrapper supporting `--help`, `--version`, `--dry-run`, and `--target <dir>`.
* **Trade-Offs**:
  - *Pros*: Full unit & integration coverage without heavy mocking; single source of truth verified against root `AGENTS.md`.
  - *Cons*: One additional file (`lib/installer.js`), explicitly listed in `package.json` `"files"`.

---

## DD-05: Strict `package.json` `"files"` Allowlist

* **Context**: Without a `"files"` field, npm/npx downloads repository-internal files (`ks.txt`, `docs/`, `tests/`, `scripts/`) into every user's `npx` cache.
* **Decision**: Restrict published package contents to `["bin/", "lib/", "ksquare/", "README.md", "LICENSE"]`.
* **Trade-Offs**:
  - *Pros*: Smaller, cleaner `npx` payload; prevents accidental leakage of internal scratch or audit artifacts.
  - *Cons*: Any new runtime directory added in future versions must be explicitly added to `"files"`.

---

## DD-06: 12-Rule Universal Core With Proportionality & Surgical Changes

* **Context**: Empirical agent research (and the Dec 2 merge duplication incident) demonstrated that bloated Markdown rulebooks dilute model attention.
* **Decision**: Consolidate overlapping rules from 15 down to 12 in `ksquare/KSQUARE.md` (~10.7 KB / 107 lines), retaining Rule 5 (Observable Evidence) and Rule 9 (Bounded Recovery) at their established indices while adding Rule 4 (Surgical Changes, inspired by Andrej Karpathy's LLM coding guidelines).
* **Trade-Offs**:
  - *Pros*: Higher rule density and lower token cost per session; zero internal contradictions.
  - *Cons*: Enforcement of Markdown guidelines remains probabilistic and host-dependent (see `README.md` Known Limitations).
