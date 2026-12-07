# KSquare Blueprint Templates (V2)

These raw Markdown templates are used by `KSquare: init` to generate the `blueprints/` directory.

---

## 1. Template: `blueprints/status.md`

```markdown
# Project Status & Working Memory
**Last Updated**: [YYYY-MM-DD] | **Commit Reference**: [hash or branch]
**Project Stage**: [prototype | production]
**Project Type**: [e.g. CLI Tool, REST API, Web App, Data Pipeline, Library]
**Primary Objective**: [Core problem being solved and mission of the system]
**Target Scale**: [e.g. Local CLI, Single-user dev, <100 req/min, 10k concurrent users]
**Inspection Limits**: [None (small repo fully inspected) / Recorded limits for large codebase]

## Operating Context & Constraints
- **Existing Architecture**: [e.g. Monolith, Modular library, Microservices, Event-driven]
- **Main Technologies**: [Runtime, language, primary frameworks]
- **Known Constraints**: [e.g. Must run offline, zero native C-deps, POSIX only, strictly <50MB RAM]
- **Non-Goals**: [e.g. No multi-tenant auth in Stage 1, no cloud sync]
- **External Dependencies & Boundaries**: [e.g. Stripe API (contract known, mockable in dev), Auth0]
- **Unresolved Dependencies**: [List external services with unknown contracts or missing credentials]
- **Known Limitations**: [e.g. In-memory storage resets on restart, single worker only]

## Blueprint File Index
- `status.md`: Active context, operating constraints, Locked Expectations, Definition of Done, and immediate tasks.
- `system_design.md`: Architecture overview, component boundaries, and Verification Strategy.
- `roadmap.md`: Phased milestone checklist and observable scale upgrade triggers.
- `scan_report.md`: Latest read-only audit findings and automated check logs.
- `decisions/` (Optional): Architecture Decision Records (ADRs) for high-impact choices.
- `lessons.md` (Optional): Condition-keyed project failure lessons.
- `iterations.tsv` (Optional): Experiment ratchet ledger for `KSquare: iterate`.
- `documentation/` (Optional): In-depth domain specifications (architecture, API spec, pipelines).

---

## Locked Expectations & Target Metrics (For `KSquare: iterate`)
*(Define immutable success targets and evaluators here during `KSquare: init` or after `KSquare: audit`. Never weaken locked evaluators to force a pass).*

| Metric / Expectation | Locked Evaluator Command / Method | Baseline | Target | Status |
|---|---|---|---|---|
| [e.g. Core test suite] | [e.g. `npm test`] | [e.g. 0/12 passing] | [e.g. 12/12 passing] | [Pending / Met] |

---

## Active Tasks & Definition of Done (DoD)
*(For non-trivial implementation tasks, define DoD before coding. Skip formal table only for low-impact trivial fixes).*

| Task | Specific Expected Outcome | Verification Method | Expected Observable Evidence | Status |
|---|---|---|---|---|
| [Task 1.1] | [e.g. Endpoint handles concurrent uploads] | [e.g. Run concurrent upload script with 10 workers] | [e.g. 10 files created with matching MD5 hashes] | [Pending / Verified] |

---

## Current Focus & Immediate Next Tasks
- [ ] Task 1.1: [Description]
- [ ] Task 1.2: [Description]
- [ ] Task 1.3: [Description]

---

## Recent Session Log (Context for New Chats)
*Retain only the last 3 meaningful session entries. Update at the end of a work session or when requested, not after every trivial task. Do not record sensitive details.*

- **[YYYY-MM-DD]**: [Summary of what was completed, decisions made, verified evidence, and exact starting point for next session.]
```

---

## 2. Template: `blueprints/system_design.md`

````markdown
# System Design Specification

## 1. Architecture Overview
[High-level description of system components, responsibilities, and how data moves between them.]

```
[ASCII or Mermaid Data-Flow Diagram showing Client, Server, Processing Engines, and Storage]
```

## 2. Component Boundaries & Modularity
- **Component A**: [Responsibility, inputs, outputs, interface contracts]
- **Component B**: [Responsibility, inputs, outputs, interface contracts]

## 3. Technology Stack & Key Libraries
- **Language / Runtime**: [e.g., Python 3.11 / Node 20 / Go 1.22]
- **Processing Engine / Core Logic**: [Primary computation libraries]
- **Storage & State**: [e.g., Ephemeral UUID directories / SQLite / In-memory]
- **Security / Auth**: [Vetted libraries only; never custom crypto]

## 4. Concurrency & Error Budgets
- **Isolation Strategy**: [How multiple concurrent requests or jobs are kept isolated without race conditions]
- **Failure Recovery**: [How failure states, timeouts, or invalid payloads are handled]

## 5. Verification Strategy (Discovered Project Checks)
*(Record existing verification tools discovered in the repository. Mark absent tools as NOT CONFIGURED. Do not invent commands).*
- **Unit Test Suite**: [e.g. `pytest tests/unit` | `npm test` | NOT CONFIGURED]
- **Integration Test Suite**: [e.g. `pytest tests/integration` | NOT CONFIGURED]
- **Linter**: [e.g. `flake8` | `eslint .` | NOT CONFIGURED]
- **Typechecker**: [e.g. `mypy src/` | `tsc --noEmit` | NOT CONFIGURED]
- **Build / Packaging**: [e.g. `cargo check` | `npm run build` | NOT CONFIGURED]
- **Runtime / Health Check**: [e.g. `curl -f http://localhost:8000/health` | NOT CONFIGURED]
- **Visual Inspection**: [e.g. Headless browser screenshot / Manual UI verification | NOT APPLICABLE]
- **Domain-Specific Checks**: [e.g. Database schema migration test / ABI check | NOT CONFIGURED]
````

---

## 3. Template: `blueprints/roadmap.md`

```markdown
# Project Roadmap & Stage Triggers

*(Note: Stages and tasks below are project-specific examples. A project may have 1 to N stages. Add complexity only when justified by an observable project-specific trigger).*

## Stage 1: [Stage 1 Name - e.g. Baseline Implementation & Hardening] (Current)
**Scale Target**: [e.g. Local single-user developer environment / Prototype MVP]
**Stage Exit Criteria**: [Measurable project-specific exit criteria, e.g. Core workflows verified with observable evidence / Automated test suite passing / Key API contract satisfied]
- [ ] [Task 1.1: Core environment & dependency stability]
- [ ] [Task 1.2: State isolation and concurrency safety]
- [ ] [Task 1.3: Core feature implementation]

---

## Stage 2: [Stage 2 Name - Next Scale Milestone]
**Upgrade Trigger**: [Explicit observable metric, e.g. "Triggered when concurrent requests > 50 or file payload > 10MB"]
*Do not implement these components until the upgrade trigger is reached.*
- [ ] [Task 2.1: Asynchronous job queue / background worker offloading]
- [ ] [Task 2.2: Distributed caching or persistent storage]
```

---

## 4. Template: `blueprints/decisions/ADR-000-template.md`
*(Create only for High-Impact decisions: public APIs, storage engines, security boundaries, concurrency models).*

```markdown
# ADR-[NUMBER]: [Short Title of Architectural Decision]

**Status**: [Proposed | Accepted | Superseded | Deprecated]
**Date**: [YYYY-MM-DD]
**Author**: [Agent / Developer]
**Reversibility**: [High | Medium | Low]

## 1. Context & Problem Statement
[What problem is being solved? What forces, requirements, and constraints govern this decision?]

## 2. Relevant Constraints
- [Constraint 1: e.g. Must run in environments without Docker]
- [Constraint 2: e.g. Max latency SLA < 50ms]

## 3. Considered Options
### Option A: [Name of Approach 1]
- **Description**: [How it works]
- **Pros**: [Advantages]
- **Cons**: [Trade-offs, failure modes, complexity cost]

### Option B: [Name of Approach 2]
- **Description**: [How it works]
- **Pros**: [Advantages]
- **Cons**: [Trade-offs, failure modes, complexity cost]

## 4. Selected Approach & Rationale
[Which approach was selected and why? Explain why the chosen trade-offs are appropriate for the current project stage and scale.]

## 5. Explicit Assumptions
- [Assumption 1: e.g. Expected write volume will not exceed 500 ops/sec in Stage 1]
- [Assumption 2: e.g. Host system provides POSIX-compliant file locking]

## 6. What Would Invalidate This Decision?
[Explicit observable conditions under which this decision should be reconsidered or reversed (e.g. "If dataset exceeds RAM capacity" or "If write contention causes timeouts").]

## 7. Consequences & Impact
- **Positive**: [Benefits realized]
- **Negative / Technical Debt**: [Added complexity or operational burdens accepted]

## 8. Verification & Revisit Conditions
- **Verification Method**: [How this decision's correctness and performance will be measured]
- **Revisit Date / Milestone**: [When this decision will be reviewed]
```

---

## 5. Template: `blueprints/lessons.md`
*(Optional file to record condition-keyed project failure lessons. Never store vague aphorisms; store structured trigger-action pairs).*

```markdown
# Project Engineering Lessons & Failure Patterns

Record verified failure modes and actionable corrections encountered in this project.
A lesson recorded here remains project-specific unless promoted to universal core rules by explicit human approval across multiple unrelated domains.

---

### LESSON-[NUMBER]: [Short Actionable Summary]
- **Trigger Condition**: [Exact technical context, e.g. "When spawning worker subprocesses in Python on Windows"]
- **Observed Failure**: [What broke, e.g. "Subprocess fails with EOFError during multiprocessing bootstrap"]
- **Root Cause**: [Underlying technical mechanism, e.g. "Windows uses spawn instead of fork; entry point lacked if __name__ == '__main__': guard"]
- **Evidence**: [File, test log, or reproduction command demonstrating failure]
- **Corrective Approach**: [Actionable solution, e.g. "Guard multiprocessing bootstrap and use explicit freeze_support()"]
- **Applicable Domain**: [e.g. Python / Multiprocessing / Windows]
- **Confidence**: [Confirmed | Probable]
- **Date**: [YYYY-MM-DD]
- **Source Task**: [Task reference or commit hash]
```

---

## 6. Template: `blueprints/documentation/architecture.md`
*(Optional deep-dive document created when system involves complex multi-tier pipelines or concurrency).*

```markdown
# Architecture & Concurrency Deep-Dive

## 1. End-to-End Data Flow
[Detailed tracing of a request from ingestion, processing across workers, to output delivery.]

## 2. Scalability Bottlenecks in Existing Code
[Analysis of shared state, disk I/O locks, synchronous event loop blocking, or platform dependencies.]

## 3. The Scalable Target Architecture
- **State Isolation**: Ephemeral session/request UUIDs.
- **Worker Concurrency**: Async thread pools or process pools for compute-heavy tasks.
- **Cross-Platform Compatibility**: Portable engines without host-specific binary coupling.
```

---

## 7. Template: `blueprints/algorithms/<name>/spec.md`

```markdown
# Algorithm Challenge: [Problem / Feature Name]

## 1. Problem Statement & Invariants
[Formal description of the input, expected output, and edge case invariants to satisfy.]

## 2. Target Constraints & Performance Requirements
- **Time Complexity Target**: [e.g. O(N log N)]
- **Space Complexity Target**: [e.g. O(1) or O(N)]
- **Scale Requirements**: [e.g. Must handle up to 100,000 items within 200ms]
*(Note: The standard algorithm classification is revealed in `learning.md` to preserve the design challenge).*

## 3. Verification & Test Contract
- Reference implementation code location: `src/...`
- Test suite location in codebase: `tests/test_[name]...`
- Required edge cases to pass:
  - Empty input / zero boundary.
  - Maximum size payload.
  - Out-of-order sequence.

## 4. Implementation States & Active Selection
- **Reference**: Agent's default working implementation (maintained in codebase).
- **Experimental**: User's custom implementation challenge.
- **Active Selection Mirror**: [`reference` | `experimental`]
*(Note: The actual code/configuration in the project that selects the active implementation is the source of truth. This field merely mirrors that state. If they disagree, code wins and drift is reported).*
```

---

## 8. Template: `blueprints/algorithms/<name>/learning.md`

```markdown
# Learning Notes & Reference Breakdown: [Problem / Feature Name]
*(Study this after attempting the challenge in `spec.md`)*

## 1. Standard Algorithm Classification
- **Standard Algorithm Name**: [e.g. A* Search, Sliding Window, Boyer-Moore Voting, Raft]

## 2. Why This Approach?
[Theoretical explanation of why this algorithm was chosen over alternatives.]

## 3. Key Invariants & Proof of Correctness
[How the reference algorithm guarantees correctness across edge cases.]

## 4. Trade-off Analysis
[What was sacrificed: e.g. Memory overhead traded for faster lookup speed.]
```

---

## 9. Template: `blueprints/scan_report.md`

```markdown
# KSquare Scan Report
**Date**: [YYYY-MM-DD] | **Commit**: [git commit hash / "uncommitted"]
**Project Stage**: [prototype | production] | **Target Scale**: [Scale Target]

## Automated Checks Output
- Test Suite: [Command: `...` | Result: PASSED / FAILED | Exit code: X | Output: ...] (or NOT CONFIGURED / NOT RUN)
- Linter: [Command: `...` | Result: PASSED / FAILED | Exit code: X | Output: ...] (or NOT CONFIGURED / NOT RUN)
- Typechecker: [Command: `...` | Result: PASSED / FAILED | Exit code: X | Output: ...] (or NOT CONFIGURED / NOT RUN)

## Verification Strategy & Integrity
- Core Leakage: [None detected / Issues noted]
- Test Integrity: [Intact / Warnings noted]

## Findings
| Observed (file:line) | Inferred Risk | Impact at Current Scale | What Would Confirm It |
|---|---|---|---|

STATUS: INITIALIZED

## Proposed Plan Adjustments (Requires User Approval)
- None.
```

---

## 10. Template: `blueprints/iterations.tsv`
*(Optional tab-separated ratchet ledger created when running `KSquare: iterate`. Logs every KEEP, REVERT, and CRASH round so fresh sessions never repeat dead ends).*

```tsv
round	timestamp	hypothesis	target_files	evaluator	metric_before	metric_after	decision	notes
0	YYYY-MM-DDTHH:MM	Baseline measurement	-	npm test	0/10 pass	0/10 pass	BASELINE	Initial checkpoint
1	YYYY-MM-DDTHH:MM	Example: add request lock around file write	src/queue.js	npm test	0/10 pass	7/10 pass	KEEP	Eliminated write race
2	YYYY-MM-DDTHH:MM	Example: batch disk flushes	src/queue.js	npm test	7/10 pass	6/10 pass	REVERT	Broke timeout edge case; logged in lessons.md
```
