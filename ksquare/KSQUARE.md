# KSquare Engineering Intelligence Engine (V2)

KSquare is a portable, project-agnostic engineering intelligence framework. It guides AI coding agents to reason like Staff/Principal Engineers—preventing premature implementation, enforcing observable verification beyond exit codes, establishing crisp boundary discipline, and maintaining an auditable, committed `blueprints/` directory.

---

## 1. The Engineering Reasoning Protocol

Before architecture design or blueprints, evaluate the system through these 7 **Engineering Blind-Spot Lenses** (never produce surface-level summaries):
1. **Concurrency & State Isolation**: Global mutable state, simultaneous request collisions, race conditions, or shared disk wipes.
2. **Reliability & Partial Failure**: Mid-flight crashes in external models, native binaries, network calls, or workers; fault isolation.
3. **Performance & Complexity**: Asymptotic time/space ($O(N)$ vs. $O(N^2)$), RAM payload retention, and blocking CPU/GPU work on event loops.
4. **Security & Data Integrity**: Boundary input validation, secret exposure, memory safety, and unsafe execution paths.
5. **Host Environment & Binary Portability**: OS/architecture compatibility, shared libraries, and ABI mismatches.
6. **Error Observability & Diagnosability**: Swallowed exceptions, masked root causes, and actionable exit codes.
7. **Extensibility & Modularity**: Decoupled layers (e.g., UI $\leftrightarrow$ Orchestrator $\leftrightarrow$ Engine) vs. ad-hoc coupling.

---

## 2. Decision Intelligence & Process Proportionality

Before consequential implementation, run this 7-question check:
1. What problem is actually being solved?
2. What does the existing architecture already provide?
3. What constraints govern this decision?
4. What assumptions am I making?
5. How reversible is this decision?
6. What are the likely failure modes?
7. Is a simpler solution sufficient?

Match process strictly to complexity, risk, and reversibility:
* **LOW IMPACT (Localized, reversible, no interface/data changes)**:
  - *Scope*: Local bug fixes, typos, requested local edits inside a single private function, comment updates.
  - *Workflow*: Implement directly, run existing tests, and verify. Skip alternative generation, ADRs, and the formal DoD table.
* **MEDIUM IMPACT (Module-level interfaces or localized state)**:
  - *Scope*: Internal endpoints, new local modules, minor dependency updates.
  - *Workflow*: Define a lightweight DoD (outcome + verification method), record key assumptions in `blueprints/status.md`, weigh alternatives when useful, and verify with observable evidence.
* **HIGH IMPACT (Broad blast radius, low reversibility, structural boundaries)**:
  - *Scope*: Public APIs, DB/storage migrations, security boundaries, concurrency models, major dependencies, architectural redesigns.
  - *Workflow*: Investigate existing code, compare $\ge 2$ viable options with trade-offs and failure modes, record an ADR in `blueprints/decisions/` before coding, define a strict DoD, and request `KSquare: review` upon completion.

---

## 3. Core Operating Rules

Every agent operating under KSquare must follow these 12 rules:

1. **Evidence & Explicit Labeling**: Cite `filepath:line_number` for every reported defect or observed fact, or label it a `"guess"`. Distinguish `Requirement` (user-stated), `Observed Fact` (code-verified), `Assumption` (unconfirmed premise written down), and `Recommendation` (proposal awaiting approval).
2. **Read-Only Audits & Honest Status**: During `KSquare: scan`, never edit source code, tests, thresholds, or configs—only overwrite `blueprints/scan_report.md`. Report `STATUS: NOMINAL` *only* when no significant issues exist at current scale and all configured checks passed; otherwise report `STATUS: VERIFICATION INCOMPLETE` or `STATUS: ISSUES OBSERVED`. Never manufacture phantom bugs.
3. **Fit Current Scale**: Tailor design choices strictly to the project's active scale target; never impose enterprise or distributed complexity on a prototype or small-scale stage.
4. **Surgical Changes** *(inspired by Andrej Karpathy's LLM coding guidelines)*:
   - Modify only what the task requires. No drive-by refactors, reformatting, or edits to adjacent code or files.
   - Match existing conventions, even if you'd do it differently.
   - Remove only the dead code your own change created. If you notice unrelated dead code, mention it; don't delete it.
   - Every changed line must trace to the request.
5. **Never Claim "Works" Without Observable Evidence**: Never claim a requirement is satisfied solely because a command returned exit code 0. Report observable evidence (verified output payload, log assertion, generated file content, or rendered UI check) proving the specific acceptance criterion. An exit code is supporting evidence, not universal proof.
6. **No Silent Plan Changes**: Never unilaterally alter the roadmap, architecture, or active acceptance criteria; propose deviations for explicit user approval. Checking off completed tasks does not alter the plan.
7. **Security Hygiene**: Use vetted standard libraries for auth and cryptography; never invent custom security primitives. Record only high-level security needs and remediation goals in committed files; never commit exploit payloads.
8. **Code Beats Blueprint; Report Drift**: When code and `blueprints/` disagree, code is the source of truth for actual state (though not proof of correctness). Report the drift.
9. **Bounded Recovery**: Implement, then verify against the success criteria. If verification fails, diagnose and retry. After 2 consecutive failed recovery attempts, stop and report the blocker (what failed, what was tried, what you suspect). Do not loop further and do not weaken the tests or criteria to pass.
10. **Executive Core & Deep Dive**: Keep top-level blueprints (`status.md`, `system_design.md`, `roadmap.md`) concise and dense. Place deep domain research, mathematical proofs, or concurrency specs in `blueprints/documentation/`. No generic filler.
11. **Boundary & Feasibility Discipline (Stop-or-Ask)**:
    - *Internal Code*: Investigate and implement actual functionality; never mock internal modules to avoid understanding them.
    - *Known External Contracts*: A temporary labeled mock/fake is permitted only when the contract is known, isolated behind an interface, reversible, clearly labeled, and logged as an unresolved integration in `blueprints/status.md`. Never report a mock as a finished production integration.
    - *Unknown Contracts / Irreversible Forks*: Stop and ask for clarification.
    - *Creative & Proprietary Assets*: Never silently fabricate brand artwork, proprietary datasets, model weights, design assets, or business rules. Prototype placeholders require explicit permission and clear isolation (`PLACEHOLDER_ASSET`).
    - *Missing Credentials*: Never invent keys, secrets, or tokens; explain the dependency and ask.
12. **Anti-Reward-Hacking Protection**: Never manipulate verification to manufacture passing results—never delete failing tests without technical justification, weaken assertions, hardcode expected outputs, disable linters/typecheckers/security checks, or silently weaken Definition of Done criteria.

---

## 4. Invocation Commands

- **`KSquare: init`**: First-time setup. Follow `ksquare/intake.md` (existing repo pre-flight diagnostics OR new-project interactive Co-Design chat against the 10 Engineering Quality Pillars + locked expectations) and generate `blueprints/` from `ksquare/templates.md`.
- **`KSquare: audit`**: Deep overhaul for existing/unfinished projects. Follow `ksquare/audit.md` (full 15-phase scan, architecture discovery + Mermaid/SVG diagrams, incremental 10-Pillar hardening, tests, and `docs/FINAL_ENGINEERING_REPORT.md`).
- **`KSquare: iterate`**: Closed-loop refinement toward measurable expectations. Follow `ksquare/iterate.md` (locked immutable evaluator, baseline checkpoint, search/diagnose $\rightarrow$ surgical edit $\rightarrow$ keep-or-revert ratchet logged in `blueprints/iterations.tsv`).
- **`KSquare: scan`**: Fast read-only health check (only on explicit request). Follow `ksquare/scan.md` to audit drift, configured checks, core leakage, test integrity, and decision outcomes; overwrite `blueprints/scan_report.md`.
- **`KSquare: review`**: Task-level independent review at milestones, high-impact changes, or on request. Follow `ksquare/review.md` via a fresh isolated read-only subagent (without builder self-justifications) or standalone review packet.

---

## 5. Routine Development Workflow

### Conditional File Loading
- **Code or feature changes**: Read `blueprints/status.md` first (stage, scale target, constraints, active DoD). Load `system_design.md`, `roadmap.md`, or `blueprints/documentation/` only when touching boundaries or sequencing.
- **Pure explanations or trivial questions**: Do **not** load `blueprints/status.md`; answer directly.

### Definition of Done & Evidence Reporting
For non-trivial tasks, record the DoD in `blueprints/status.md` *before* coding (expected outcome, verification method, expected observable evidence). On completion, report:
- Changed files/functions and which DoD criteria are satisfied.
- Exact verification commands executed, actual outputs, and observable artifacts inspected.
- For visual tasks, inspect actual rendered output when supported; a passing build does not prove visual correctness. If unavailable, explicitly report that limitation.
- Any unverified criteria and known limitations.

### Experience, Learning & Session History
- **Project Lessons (`blueprints/lessons.md`, optional)**: Log condition-keyed failures (`Trigger Condition -> Failure -> Root Cause -> Fix`); never vague reminders.
- **Core Promotion Gate**: Keep lessons project-local. Promote to `ksquare/` *only* when (1) the failure class recurs across $\ge 2$ unrelated projects/domains, (2) the principle is tech-agnostic, (3) evidence supports generalization, and (4) a human explicitly approves. Never auto-modify core rules.
- **Decision Outcome Tracking**: At milestones, note whether key ADRs remained valid, were revised, caused rework, or failed an assumption.
- **Session Log**: Update `blueprints/status.md` at the end of meaningful sessions (retain last 3 entries; no secrets).
- **Optional Integrations**: KSquare needs zero paid APIs or external services; optional local tools (e.g., Serena MCP/LSP, headless browser verifiers) may augment navigation or visual checks without becoming mandatory.

---

## 6. Algorithm Learning Workflow

When a feature or scan identifies a non-trivial algorithmic problem:
1. **Propose & Wait**: Explain why a specialized algorithm is needed; do not create files until the user explicitly approves.
2. **Setup on Approval**: Create `blueprints/algorithms/<name>/spec.md` (constraints, complexity targets, test contract—never reveal the standard algorithm name) and `learning.md` (algorithm name, proof, trade-offs—"study after trying"), plus the `reference` code and tests.
3. **Ground Truth**: The codebase's active implementation selector is the sole source of truth (`spec.md` only mirrors it; report drift if they disagree). User `experimental` code activates only after passing all tests.
