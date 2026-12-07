# KSquare Deep Audit & Overhaul Protocol (`KSquare: audit`)

When taking over an existing, messy, or unfinished repository, run `KSquare: audit` to perform a full architecture discovery, 10-Pillar engineering hardening, diagram generation, testing, and documentation pass—without blindly rewriting working code.

*(For a quick, strictly read-only health check, use `KSquare: scan` instead.)*

---

## 1. Core Execution Principles

1. **Scan Before Changing**: Understand the full codebase before refactoring a single line.
2. **Discover, Never Assume**: Determine language, framework, database, and architecture from actual source files and configs—never solely from `README.md`.
3. **Preserve Working & Unfinished Code**: Maintain backward compatibility and preserve unfinished work unless clear evidence proves it is obsolete or harmful.
4. **No Fabrication or Fake Layers**: Never invent features, metrics, APIs, UI layers, or databases that do not exist in the project.
5. **No Mocks Replacing Real Logic & No Secrets**: Never replace real functionality with placeholders; never print, document, or commit real credentials.
6. **Respect Git & Protect Uncommitted Work**: Check `git status`, branches, and history first; never overwrite uncommitted changes.
7. **Proportional & Incremental**: Adapt recommendations to the project's actual scale and stack; verify each safe change incrementally.
8. **Ask Before Destructive Changes**: For destructive removals, DB migrations, major dependency upgrades, public API breaks, or major architectural migrations, explain impact and get explicit user approval first. Never deploy, publish, or push commits without authorization.

---

## 2. The 10 Engineering Quality Pillars

Evaluate and harden the repository across all **10 Pillars**—marking any pillar `Not Applicable` cleanly if the repository does not contain that layer (e.g., no UI or no HTTP API in a pure CLI tool):

1. **Clean Folder Structure**: Group related modules logically, separate responsibilities, eliminate confusing nesting or oversized god-files, and update all imports safely.
2. **Separate Business Logic from UI / Presentation**: Keep domain logic, API calls, and validation out of presentation components; extract focused services, hooks, or utilities without over-fragmenting trivial functions.
3. **Remove Duplicate & Dead Code**: Consolidate genuinely repeated logic and remove confirmed dead code *only* after checking dynamic imports, route registrations, reflection, build configs, and unfinished work. Document significant removals.
4. **Consistent Naming Conventions**: Align file, folder, class, function, variable, component, type, endpoint, entity, and env-var naming with the stack's standard conventions without breaking public contracts silently.
5. **Proper Error Handling, Validation & Logging**: Validate inputs at boundaries; never silently swallow exceptions, leak internal stack traces to end users, return misleading success responses, or log secrets; preserve actionable diagnostic context.
6. **Separate Environment Config & Secrets from Code**: Centralize env loading and validation, provide safe defaults only where valid, create/update `.env.example`, verify `.gitignore` excludes real `.env` files, and remove hardcoded secrets.
7. **Modularise Reusable Components & Services**: Extract genuinely reusable UI components, services, validators, and utilities with clear module boundaries and interfaces—no speculative abstractions for one-off code.
8. **Proper State Management**: Audit local, global, server, cached, persistent, form, and auth state for duplication, race conditions, stale data, and unclear ownership; improve using the existing stack's best practices before adding libraries.
9. **Document the Codebase (+ Architecture Diagrams)**: Produce accurate `README.md` (with embedded architecture diagram), `docs/ARCHITECTURE.md`, `docs/DESIGN_DECISIONS.md`, `docs/DEVELOPMENT_LOG.md`, `docs/ROADMAP.md`, and API docs (if an API exists).
10. **Scalable API / Service Structure** *(when backend/API exists)*: Clean route/controller/service/persistence separation, consistent HTTP methods/status codes, request validation, auth boundaries, pagination/filtering/rate limiting where justified—no fake microservices.

---

## 3. Strict Execution Workflow (15 Phases in Order)

Execute these steps in order; **never skip the initial audit**:

1. **Phase 1 — Complete Repository Scan & Git Protection**:
   - Inspect all relevant source, config, env, test, CI/CD, Docker, asset, and doc files (excluding generated dirs like `node_modules/`, `dist/`, `.git/`, `venv/`, `target/`).
   - Check `git status`, branches, and recent commits to protect existing changes.
   - Check `TODO`/`FIXME`/`HACK` comments, duplicates, dead code, security-sensitive paths, and performance hotspots.
   - Write **`docs/PROJECT_AUDIT.md`** covering: project overview, actual tech stack & runtime versions, repo structure, current architecture, modules, data flow, API/DB (if present), existing & incomplete features, code quality, security, performance, test & doc gaps, technical debt, and findings classified as `Critical` / `High` / `Medium` / `Low` / `Informational` with exact `file:line` evidence.
2. **Phase 2 — Architecture Discovery**:
   - Trace startup, execution flow, dependencies, request/response paths, persistence, external services, auth, state transitions, and background jobs.
   - Identify only patterns actually supported by code and document them in **`docs/ARCHITECTURE.md`**.
3. **Phase 3 — Architecture Diagram Generation**:
   - Create **`docs/architecture.mmd`** (Mermaid source matching verified components only).
   - Render **`docs/architecture.svg`** (or PNG fallback) and embed it directly into root **`README.md`** with a short explanation. If rendering tooling is unavailable, embed clean vector SVG or Mermaid directly and report the limitation honestly.
4. **Prioritized Improvement Plan**:
   - Rank safe low-risk improvements vs. high-risk changes needing explicit user approval.
5. **Phases 4–12 — Incremental 10-Pillar Refactoring**:
   - Proceed safely on low-risk fixes across applicable Pillars 1–8 and 10 (structure, logic/UI separation, verified dead/duplicate cleanup, naming, error handling/logging, env/security, modularity, state management, API structure).
   - Verify after each logical batch so working functionality is never broken.
6. **Phase 13 — Documentation Suite**:
   - Update root **`README.md`** (overview, problem, features, embedded diagram, stack, structure, setup, env, dev/build/test/deploy commands, limitations, roadmap—zero fabricated features).
   - Create/update **`docs/DESIGN_DECISIONS.md`**, **`docs/DEVELOPMENT_LOG.md`**, **`docs/ROADMAP.md`**, and API docs (only if an API exists).
7. **Phase 14 — Testing & QA Verification**:
   - Run all available linters, typecheckers, unit/integration/E2E tests, and production builds; add tests for critical logic where practical.
   - Report actual executed commands and observable outputs (Rule 5); report blockers honestly if services/credentials are unavailable.
8. **Phase 15 — Final Engineering Report & Loop Handoff**:
   - Write **`docs/FINAL_ENGINEERING_REPORT.md`** covering initial state, architecture discovered, improvements made, structure/dead-code/error/security/API/state changes, diagrams, docs, modified files, exact test results, remaining debt, limitations, and next tasks—explicitly separated into `Completed`, `Partially Completed`, `Not Completed`, and `Requires External Configuration or Human Intervention`.
   - Sync remaining measurable improvement targets and verification commands into **`blueprints/status.md`** so the user can immediately run **`KSquare: iterate`** to close remaining gaps.
