# KSquare Intake Protocol (`KSquare: init`)

When the user runs `KSquare: init`, detect whether the repository is an **Existing Codebase** or a **Brand New Project**, then produce an evidence-backed `blueprints/` directory with locked expectations and measurable targets.

---

## Step 1: Detect Mode & Deep Discovery

### Mode A: Existing Codebase (Mid-Flight / Legacy Project)
*(Note: If the user wants a full 15-phase codebase audit, architecture diagrams, 10-Pillar refactoring, and `docs/` overhaul instead of quick onboarding, recommend and dispatch **`KSquare: audit`** (`ksquare/audit.md`).)*

1. **Repository Inspection & Pre-Flight Diagnostics**:
   - Inspect all relevant project-owned source code, tests, build configs, and docs (strictly exclude generated directories: `node_modules/`, `venv/`, `dist/`, `.git/`, `target/`).
   - **Extract Operating Context**: Primary objective, existing architecture, main technologies, external dependencies/boundaries, missing contracts, required creative/proprietary assets, and existing test/lint/typecheck/build commands (mark absent checks as `NOT CONFIGURED`; never invent commands).
   - **Apply the 7 Engineering Blind-Spot Lenses**: Concurrency & state, reliability & partial failure, performance, security, binary/OS portability, observability, and dependency/ABI stability.
   - **Active Root-Cause Discovery**: Never accept vague claims (*"it's failing"*) without identifying the underlying technical mechanism; execute quick terminal checks and record actual outputs.
2. **Focused Clarifying Interview (Max 3 to 5 Questions)**:
   Never ask questions whose answers are already visible in code. Focus on:
   - **Project Stage**: `prototype` or `production`.
   - **Core Ambition & Target Scale**.
   - **Known Constraints & Non-Goals**.
   - **External Service / Asset / Credential Availability**.
3. **Label All Information**: Distinguish `Requirement`, `Observed Fact` (`filepath:line`), `Assumption`, and `Recommendation`.
4. **Log Initial Gaps**: Record verified issues in `blueprints/scan_report.md` (`Observed (file:line) | Inferred Risk | Impact at Current Scale | What Would Confirm It`).

---

### Mode B: Brand New Project (Interactive Co-Design & Expectation Contract)
Never jump straight from a vague one-sentence idea into code generation. Act as a thoughtful, skeptical Staff Engineer and run this **3-Phase Co-Design** flow:

#### Phase 1: Open Co-Design Conversation
Invite the user to share everything in their head before locking any architecture:
- Vision, problem statement, target users, and **Project Stage** (`prototype` vs. `production`).
- All **references, links, screenshots, inspirations, and "what great looks like" examples**.
- Preferred tech stack, deployment target, constraints, and explicit **Non-Goals**.
- Continue natural back-and-forth turns until all core ideas and ambiguities are surfaced—do **not** rush to code while major questions remain open.

#### Phase 2: Adversarial Staff-Engineer Challenge & 10-Pillar Day-1 Architecture
Before writing blueprints, actively push back on weak assumptions, scope creep, premature distributed complexity, and missing external dependencies/creative assets (Rule 11). Design the Day-1 blueprint cleanly against all applicable **10 Engineering Quality Pillars** (skip pillars genuinely not applicable to the project type):
1. Clean folder structure & clear module boundaries.
2. Separation of business logic from UI/presentation.
3. Zero duplicate or dead scaffolding from Day 1.
4. Consistent naming conventions for the chosen stack.
5. Error handling, boundary validation, and structured logging strategy.
6. Environment configuration & secret separation (`.env.example`, `.gitignore`).
7. Modular reusable components and shared services (only where justified).
8. Clear state management & data ownership boundaries.
9. Codebase documentation & architecture diagram plan.
10. Scalable API / service boundaries (only when a backend/API exists).

#### Phase 3: Lock Target Expectations & Measurable Metrics
Translate the user's vision into a concrete **Expectation Sheet** inside `blueprints/status.md` before coding starts:
- **Hard Automated Evaluators**: Exact test, lint, typecheck, build, or benchmark commands + numeric/boolean targets (e.g., unit tests pass, P95 latency `< 100ms`, zero type errors).
- **Concrete Qualitative Bar**: Verifiable non-numeric expectations (e.g., exact UI states, responsive breakpoints, accessibility checks, reference alignment).
- These locked expectations serve as the immutable target for **`KSquare: iterate`** once implementation begins.

---

## Step 2: Establish Stage Triggers & Verification Strategy

1. **Stage Triggers (`blueprints/roadmap.md`)**:
   - **Stage 1 (Baseline)**: Minimal, clean architecture meeting the initial scale target.
   - **Stage 2+ (Scaling)**: Add complexity *only* when an explicit observable trigger is hit (e.g., *"When concurrent users > 50"* or *"When dataset > 1 GB"*).
2. **Verification Strategy (`blueprints/system_design.md`)**:
   - Record concrete verification commands discovered or planned for the project; mark absent checks as `NOT CONFIGURED`. Do not install unnecessary dependencies merely for green badges.

---

## Step 3: Populate `blueprints/` (Executive Core + Deep Dive)

Generate rigorous, non-generic blueprints using `ksquare/templates.md`:
1. **`blueprints/status.md`**: Executive dashboard (Project Stage, Type, Objective, Target Scale, Constraints, **Locked Expectations & Target Metrics**, Active DoD, and 3-entry Session Log).
2. **`blueprints/system_design.md`**: Architecture overview, component boundaries, tech stack, concurrency/error budgets, and Verification Strategy.
3. **`blueprints/roadmap.md`**: Stage checklist with explicit numerical upgrade triggers.
4. **`blueprints/scan_report.md`**: Initial baseline (`STATUS: INITIALIZED` or `STATUS: ISSUES OBSERVED`).
5. **Optional Artifacts (Only When Justified)**: `blueprints/decisions/` (High-Impact ADRs), `blueprints/lessons.md` (condition-keyed lessons), `blueprints/iterations.tsv` (created when running `KSquare: iterate`), and `blueprints/documentation/` (deep-dive specs).

---

## Step 4: Stop and Confirm

Present the complete blueprint summary and Locked Expectations to the user. **Do not begin implementation until the user explicitly reviews and approves the target spec.**
