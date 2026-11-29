# KSquare Intake Protocol (`KSquare: init`)

When the user runs `KSquare: init`, follow this exact sequence to generate a rigorous, deeply researched `blueprints/` directory.

---

## Step 1: Detect Mode & Deep Technical Inspection

### Mode A: Existing Codebase (Mid-Flight Project)
1. **Repository Inspection & Pre-Flight Diagnostics**:
   - Inspect all relevant project-owned source code, tests, build configurations, and documentation. Strictly exclude generated directories (`node_modules/`, `venv/`, `dist/`, `.git/`, `target/`).
   - **Apply the 7 Engineering Blind-Spot Lenses**:
     - *Concurrency & State*: Search for global mutable state, shared file writes, or cross-request collisions.
     - *Reliability & Failure*: Check how subprocesses, external models, or network calls handle failure.
     - *Performance*: Check for synchronous CPU/GPU operations blocking async servers, unbuffered I/O, or memory leaks.
     - *Security*: Check for unvalidated inputs, exposed secrets, or unsafe deserialization.
     - *Binary & OS Portability*: Verify whether binaries (e.g. `.exe`, ELF, shared objects) match the host operating system.
     - *Observability*: Check if exceptions are swallowed or error details masked.
     - *Dependencies*: Check package manifests (`requirements.txt`, `package.json`, etc.) for unpinned versions, ABI conflicts (e.g. NumPy 2.x with legacy C-extensions), or missing contrib packages.
   - **Active Root-Cause Discovery**:
     - Never accept a user statement that a component or model is "crude" or "failing" at face value without identifying the underlying technical mechanism (e.g., algorithmic limitations, missing dependencies, OS incompatibility, or memory pressure).
     - Execute quick terminal verification checks (e.g. package imports, test commands) and record exact exit codes.
2. **Clarifying Interview**:
   - Ask the user at most **3 to 5 focused questions** about:
     - The overarching **Goal / Ambition** of the project.
     - The current **Target Scale** (e.g. Local CLI, single-user dev, MVP web app with <100 users, high-concurrency API).
     - Known limitations, non-goals, or pain points.
3. State any remaining assumptions in writing.
4. **Log Initial Gaps**: Document all verified technical debt, bugs, and architectural flaws in `blueprints/scan_report.md` using the exact 4-column format: `Observed (file:line) | Inferred Risk | Impact at Current Scale | What Would Confirm It`.

### Mode B: Brand New Project (Empty Repo)
1. Ask the user at most **3 to 5 focused questions** about:
   - Overarching **Goal / Ambition**.
   - Immediate **Target Scale** vs. future ambition.
   - Core functional requirements and constraints.
   - Preferred tech stack / language constraints.
2. State non-goals and constraints clearly.

---

## Step 2: Establish the Stage Triggers

Convert the project ambition into concrete, numerical stage triggers in `blueprints/roadmap.md`:
- **Stage 1 (Baseline)**: Minimal viable implementation, simplest architecture meeting the initial scale target.
- **Stage 2+ (Scaling)**: Complexity added **only** when an explicit observable trigger is reached (e.g., *"When concurrent users > 50"* or *"When dataset size > 1 GB"*).

---

## Step 3: Populate `blueprints/` (The "Executive Core + Deep Dive" Standard)

Do **not** produce a superficial or generic blueprint. Populate `blueprints/` using templates from `ksquare/templates.md`:

1. **`blueprints/status.md`**: Dense executive dashboard (Project Type, Goal, Scale Target, Inspection Limits, Active Tasks, and 3-entry Session Log).
2. **`blueprints/system_design.md`**: Core 3-tier architecture overview, concrete component boundaries, and data-flow diagrams.
3. **`blueprints/roadmap.md`**: Stage checklist with explicit upgrade triggers.
4. **`blueprints/scan_report.md`**: Initial baseline status (`STATUS: INITIALIZED` or `STATUS: ISSUES OBSERVED` with verified findings from pre-flight diagnostics).
5. **`blueprints/documentation/` (Deep-Dive Technical Specifications)**:
   Whenever the project involves complex domain logic, neural models, cryptography, algorithmic pipelines, or non-trivial concurrency, create dedicated technical deep-dive documents inside `blueprints/documentation/` so top-level files remain dense and readable:
   - `architecture.md`: Data-flow pipelines, worker models, concurrency bottlenecks.
   - Domain-specific guides (e.g., `pipeline_tuning.md`, `model_research.md`, `steganography.md`, `api_spec.md`).

---

## Step 4: Stop and Confirm

Present the generated blueprint summary to the user. Do not begin implementation until the user reviews and confirms the initial blueprint.
