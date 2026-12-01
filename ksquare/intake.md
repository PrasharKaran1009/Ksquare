# KSquare Intake Protocol (`KSquare: init`)

When the user runs `KSquare: init`, follow this exact sequence to generate a rigorous, deeply researched `blueprints/` directory.

---

## Step 1: Detect Mode & Deep Technical Inspection

### Mode A: Existing Codebase (Mid-Flight Project)
1. **Repository Inspection & Pre-Flight Diagnostics**:
   - Inspect all relevant project-owned source code, tests, build configurations, and documentation. Strictly exclude generated directories (`node_modules/`, `venv/`, `dist/`, `.git/`, `target/`).
   - **Extract Operating Context**:
     - *Primary Objective*: What problem does this system solve?
     - *Existing Architecture*: Monolith, microservices, CLI tool, library, serverless, data pipeline.
     - *Main Technologies*: Language, framework, storage engine, network protocols.
     - *External Dependencies & Boundaries*: Third-party APIs, external hardware, native binaries.
     - *Missing Contracts*: Identify any external calls whose schema or error responses are unverified.
     - *Creative / Proprietary Assets*: Identify whether assets (logos, datasets, model weights) are required.
     - *Existing Test & Tool Infrastructure*: Discover unit tests, integration tests, linters, typecheckers, build commands. Do not invent missing commands; mark as `not configured`.
   - **Apply the 7 Engineering Blind-Spot Lenses**:
     - *Concurrency & State*: Search for global mutable state, shared file writes, or cross-request collisions.
     - *Reliability & Failure*: Check how subprocesses, external services, or network calls handle failure.
     - *Performance*: Check for synchronous CPU/GPU operations blocking async servers, unbuffered I/O, or memory leaks.
     - *Security*: Check for unvalidated inputs, exposed secrets, or unsafe deserialization.
     - *Binary & OS Portability*: Verify whether binaries (e.g. `.exe`, ELF, shared objects) match the host operating system.
     - *Observability*: Check if exceptions are swallowed or error details masked.
     - *Dependencies*: Check package manifests (`requirements.txt`, `package.json`, etc.) for unpinned versions, ABI conflicts, or missing native dependencies.
   - **Active Root-Cause Discovery**:
     - Never accept a user statement that a component or model is "crude" or "failing" at face value without identifying the underlying technical mechanism (e.g., algorithmic limitations, missing dependencies, OS incompatibility, or memory pressure).
     - Execute quick terminal verification checks (e.g. package imports, test commands) and record exact exit codes.

2. **Clarifying Interview (Max 3 to 5 Focused Questions)**:
   Ask at most 3 to 5 questions to resolve critical ambiguities. Never ask questions whose answers are directly observable in the code:
   - **Project Stage**: Is this currently a `prototype` (velocity prioritized, disposable abstractions acceptable) or `production` (reliability, backward compatibility, and security boundaries prioritized)?
   - **Core Ambition & Target Scale**: What is the immediate target scale (e.g., local CLI, single-user dev, <100 req/min, 10,000 concurrent users)?
   - **Known Constraints & Non-Goals**: What is explicitly out of scope for this stage?
   - **External Service / Credential Availability**: Are external third-party services, APIs, or credentials available, or must boundaries use temporary local fakes?

3. **Label All Information**:
   - `Requirement`: Explicit user statements from the interview.
   - `Observed Fact`: File and line citations from existing code (`filepath:line_number`).
   - `Assumption`: Stated premises adopted where facts are unknown (record explicitly; do not invent data).
   - `Recommendation`: Architectural proposals for initial roadmap stages.

4. **Log Initial Gaps**:
   Document all verified technical debt, bugs, and architectural flaws in `blueprints/scan_report.md` using the exact 4-column format: `Observed (file:line) | Inferred Risk | Impact at Current Scale | What Would Confirm It`.

---

### Mode B: Brand New Project (Empty Repo)
1. Ask the user at most **3 to 5 focused questions** about:
   - **Project Stage**: `prototype` or `production`.
   - **Core Objective & Ambition**.
   - **Immediate Target Scale** vs. future ambition.
   - **Tech Stack & Constraint Boundaries** (language preferences, deployment environment, external dependencies).
   - **Non-Goals**: What must *not* be built in Stage 1.
2. State all remaining assumptions in writing. Use `unknown` or `not specified` rather than hallucinating details.

---

## Step 2: Establish the Stage Triggers & Verification Strategy

1. **Stage Triggers**:
   Convert the project ambition into concrete, numerical stage triggers in `blueprints/roadmap.md`:
   - **Stage 1 (Baseline)**: Minimal viable implementation, simplest architecture meeting the initial scale target.
   - **Stage 2+ (Scaling)**: Complexity added **only** when an explicit observable trigger is reached (e.g., *"When concurrent users > 50"* or *"When dataset size > 1 GB"*).

2. **Verification Strategy**:
   In `blueprints/system_design.md`, record the concrete verification profile discovered from the repo:
   - Available test commands (unit, integration).
   - Available static analysis (linters, typecheckers).
   - Available build/runtime checks.
   - Domain-specific checks (API response, DB integrity, visual inspection).
   - Mark absent tools as `NOT CONFIGURED`. Do not mandate adding dependencies solely to satisfy a checklist.

---

## Step 3: Populate `blueprints/` (The "Executive Core + Deep Dive" Standard)

Do **not** produce a superficial or generic blueprint. Populate `blueprints/` using templates from `ksquare/templates.md`:

1. **`blueprints/status.md`**: Dense executive dashboard (Project Stage, Project Type, Goal, Scale Target, Constraints, Active Tasks with Definition of Done, and 3-entry Session Log).
2. **`blueprints/system_design.md`**: Core architecture overview, component boundaries, technology stack, and discovered Verification Strategy.
3. **`blueprints/roadmap.md`**: Stage checklist with explicit upgrade triggers.
4. **`blueprints/scan_report.md`**: Initial baseline status (`STATUS: INITIALIZED` or `STATUS: ISSUES OBSERVED` with verified findings from pre-flight diagnostics).
5. **`blueprints/decisions/`** (Optional): Created when significant architectural choices are made during intake.
6. **`blueprints/lessons.md`** (Optional): Initialized if project-specific constraints or past failure points are identified.
7. **`blueprints/documentation/` (Deep-Dive Technical Specifications)**:
   Whenever the project involves complex domain logic, cryptography, algorithmic pipelines, or non-trivial concurrency, create dedicated technical deep-dive documents inside `blueprints/documentation/` so top-level files remain dense and readable:
   - `architecture.md`: Data-flow pipelines, worker models, concurrency bottlenecks.
   - Domain-specific guides (e.g., `pipeline_tuning.md`, `model_research.md`, `api_spec.md`).

---

## Step 4: Stop and Confirm

Present the generated blueprint summary to the user. Do not begin implementation until the user reviews and confirms the initial blueprint.
