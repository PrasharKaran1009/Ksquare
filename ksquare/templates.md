# KSquare Blueprint Templates

These raw Markdown templates are used by `KSquare: init` to generate the `blueprints/` directory.

---

## 1. Template: `blueprints/status.md`

```markdown
# Project Status & Working Memory
**Last Updated**: [YYYY-MM-DD] | **Commit Reference**: [hash or branch]
**Project Type**: [e.g. CLI Tool, REST API, Static Web App, Data Pipeline]
**Goal / Ambition**: [Core mission and long-term ambition of the project]
**Current Stage**: Stage 1 — [Stage Name]
**Target Scale**: [e.g. Local CLI, Single-user dev, <100 req/min]
**Inspection Limits**: [None (small repo fully inspected) / Recorded limits for large codebase]

## Non-Goals & Core Constraints
- [Non-goal 1: e.g. No multi-tenant auth in Stage 1]
- [Constraint 1: e.g. Must run purely in local memory without external DB]

## Blueprint File Index
- `status.md`: Active context, constraints, and immediate checklist.
- `system_design.md`: Core component architecture and data flow.
- `roadmap.md`: Phased milestone checklist and scale upgrade triggers.
- `scan_report.md`: Latest audit findings and automated check logs.
- `documentation/`: In-depth domain specifications and technical research (if applicable).
  - `architecture.md`: Data flow, concurrency bottlenecks, and isolation strategies.
  - `api_spec.md`: Endpoint schemas, payload contracts, streaming specs.
  - `[domain_research].md`: In-depth domain analysis, model comparisons, or algorithmic mechanics.

---

## Current Focus & Immediate Next Tasks
- [ ] Task 1.1: [Description]
- [ ] Task 1.2: [Description]
- [ ] Task 1.3: [Description]

---

## Recent Session Log (Context for New Chats)
*Retain only the last 3 meaningful session entries. Update at the end of a work session or when requested, not after every trivial task. Do not record sensitive details.*

- **[YYYY-MM-DD]**: [Summary of what was completed, decisions made, and exact starting point for next session.]
```

---

## 2. Template: `blueprints/system_design.md`

```markdown
# System Design Specification

## 1. Architecture Overview
[High-level description of system components, responsibilities, and how data moves between them.]

```
[ASCII or Mermaid Data-Flow Diagram showing Client, Server, Processing Engines, and Storage]
```

## 2. Component Boundaries & Modularity
- **Component A**: [Responsibility, inputs, outputs, interface/contracts]
- **Component B**: [Responsibility, inputs, outputs, interface/contracts]

## 3. Technology Stack & Key Libraries
- **Language / Runtime**: [e.g., Python 3.11 / Node 20]
- **Processing Engine**: [e.g., PyTorch / ONNX Runtime / Native C++]
- **Storage & State**: [e.g., Ephemeral UUID directories / SQLite / In-memory]
- **Security / Auth**: [Vetted libraries only]

## 4. Concurrency & Error Budgets
- **Isolation Strategy**: [How multiple concurrent requests or jobs are kept isolated without race conditions]
- **Failure Recovery**: [How failure states, timeouts, or invalid payloads are handled]
```

---

## 3. Template: `blueprints/roadmap.md`

```markdown
# Project Roadmap & Stage Triggers

*(Note: Stages and tasks below are project-specific examples. A project may have 1 to N stages. Add complexity only when justified by an observable project-specific trigger).*

## Stage 1: [Stage 1 Name - e.g. Baseline Implementation & Hardening] (Current)
**Scale Target**: [e.g. Local single-user developer environment / MVP node]
**Stage Exit Criteria**: [Measurable project-specific exit criteria, e.g. Core workflows manually verified / Automated test suite passing / Key API contract satisfied]
- [ ] [Task 1.1: Core environment & dependency stability]
- [ ] [Task 1.2: State isolation and concurrency safety]
- [ ] [Task 1.3: Core feature implementation / pipeline upgrade]

---

## Stage 2: [Stage 2 Name - Next Scale Milestone]
**Upgrade Trigger**: [Explicit observable metric, e.g. "Triggered when concurrent requests > 50 or file payload > 10MB"]
*Do not implement these components until the upgrade trigger is reached.*
- [ ] [Task 2.1: Asynchronous job queue / background worker offloading]
- [ ] [Task 2.2: Distributed caching or persistent storage]
```

---

## 4. Template: `blueprints/documentation/architecture.md`
*(Optional deep-dive document created when system involves complex multi-tier pipelines or concurrency)*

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

## 5. Template: `blueprints/algorithms/<name>/spec.md`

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

## 6. Template: `blueprints/algorithms/<name>/learning.md`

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

## 7. Template: `blueprints/scan_report.md`

*(Note: During `KSquare: init`, the initial baseline report is created with `STATUS: INITIALIZED` or `STATUS: ISSUES OBSERVED` if pre-flight checks detect bugs. During `KSquare: scan`, the report state must be one of: `STATUS: NOMINAL`, `STATUS: ISSUES OBSERVED`, or `STATUS: VERIFICATION INCOMPLETE`).*

```markdown
# KSquare Scan Report
**Date**: [YYYY-MM-DD] | **Commit**: [git commit hash / "uncommitted"]
**Active Stage**: [Stage X] | **Target Scale**: [Scale Target]

## Automated Checks Output
- Test Suite: [Command: `...` | Result: PASSED / FAILED | Exit code: X] (or NOT CONFIGURED / NOT RUN)
- Linter: [Command: `...` | Result: PASSED / FAILED | Exit code: X] (or NOT CONFIGURED / NOT RUN)
- Typechecker: [Command: `...` | Result: PASSED / FAILED | Exit code: X] (or NOT CONFIGURED / NOT RUN)

## Findings
| Observed (file:line) | Inferred Risk | Impact at Current Scale | What Would Confirm It |
|---|---|---|---|

STATUS: INITIALIZED

## Proposed Plan Adjustments (Requires User Approval)
- None.
```
