# KSquare Task Review Protocol (`KSquare: review`)

`KSquare: review` conducts an independent, task-level quality review against the original task specification and its Definition of Done (DoD). 

This is a focused review of an active or recently completed work unit—it is **not** a replacement for the project-wide architectural audit performed by `KSquare: scan`.

---

## 1. Core Principles of Review

1. **Evaluate Against Requirements, Not Author Intent**: The review evaluates the actual code diff and observable verification evidence against the task's stated requirements and Definition of Done. It does not ask the builder agent whether its implementation is good.
2. **Strictly Read-Only**: The reviewer agent or reviewer prompt must never edit source code, tests, or configurations.
3. **No Sunk-Cost Justification**: The reviewer must inspect the code without exposure to the builder's iterative trial-and-error reasoning, internal apologies, or speculative rationalizations.
4. **Proportional Scope**: Review is intended for meaningful milestones, significant features, or major architectural changes. Do not run reviews on trivial typo fixes or localized one-line changes.
5. **Bounded Iteration**: Limit review cycles to at most **one initial review** and, if significant issues were found and addressed, **one targeted re-review**. Never enter an unconstrained multi-agent debate loop.
6. **Deterministic Evidence Superiority**: A clean code review does not substitute for deterministic test execution.

---

## 2. Review Modes: Host-Dependent Execution

### Mode A: Host Supports Subagents / Independent Sessions (e.g. Antigravity, Claude Code)
When the host environment supports launching an independent subagent or fresh session:

1. **Dispatch Isolated Subagent**:
   Invoke an independent, read-only subagent with a clean context window.
2. **Review Packet Content**:
   Provide strictly:
   - The original Task Description.
   - The active Definition of Done (DoD) from `blueprints/status.md`.
   - Relevant project operating constraints from `blueprints/status.md` (e.g., prototype vs. production, scale targets).
   - The git diff (`git diff HEAD~1` or uncommitted working tree diff).
   - The deterministic test execution output and terminal logs.
   - **DO NOT** pass the builder's chat history, intermediate chain-of-thought, or self-justifications.
3. **Reviewer Instructions**:
   Instruct the subagent to audit the 8 Review Dimensions (Section 3 below) and return the findings table.

### Mode B: Host Does NOT Support Subagents (Single-Session Fallback)
When the agent operates inside a single-turn or single-conversation environment without subagents:

1. **Acknowledge Non-Independence**:
   Never pretend that the builder evaluating its own work in the same chat history constitutes an independent review (self-preference bias invalidates same-context self-critique).
2. **Generate Self-Contained Review Packet**:
   The agent compiles a clean, standalone Markdown prompt packet and presents it to the user with the following instruction:
   > *"This host environment does not support isolated subagents. To execute a genuinely independent review without self-preference bias, open a fresh chat session and paste the review packet below."*
3. **Packet Structure**:
   ````markdown
   # Independent KSquare Task Review Request
   
   Please review the following code changes against the specified requirements. You are a strict, independent Staff Software Engineer. You are strictly read-only.
   
   ## Original Task & Context
   [Task description, Project Stage, and Scale Target]
   
   ## Definition of Done (Acceptance Criteria)
   [DoD table from status.md]
   
   ## Relevant Constraints
   [Constraints from status.md]
   
   ## Git Diff of Changes
   ```diff
   [git diff output]
   ```
   
   ## Execution & Test Evidence
   ```
   [Terminal command outputs]
   ```
   
   Audit the diff against the Definition of Done across the 8 KSquare Review Dimensions and report findings in the standard table.
   ````

---

## 3. The 8 Review Dimensions

The reviewer audits the diff and evidence across these specific dimensions:

1. **Requirement Satisfaction**: Did the change fully satisfy every stated criterion in the Definition of Done?
2. **Functional Defects & Regressions**: Are there edge-case bugs, off-by-one errors, unhandled null/undefined states, or broken existing workflows?
3. **Architectural & Boundary Violations**: Does internal domain logic directly depend on external infrastructure? Did the author introduce mocks inside internal packages?
4. **Missing Edge Cases & Input Validation**: Are inputs validated at the boundary? What happens with empty, malformed, or extreme inputs?
5. **Unnecessary Complexity & Gold-Plating (YAGNI)**: Did the author add unrequested abstraction layers, speculative interfaces, or excessive code (high Over-Engineering Score)?
6. **Unverified Assumptions**: Did the author state assumptions that were not verified against tests or sensors?
7. **Security & Reliability**: Are credentials safe? Are exceptions caught cleanly without swallowing errors? Are concurrency race conditions introduced?
8. **Evidence Gaps**: Were claims of completion backed by observable evidence, or merely an exit code 0?

---

## 4. Review Output Format

The review report must be structured as follows:

```markdown
# KSquare Task Review Report

**Task Reviewed**: [Task Name / Short Description]
**Reviewer Execution**: [Isolated Subagent | External Standalone Packet]
**Status**: [APPROVED | REVISIONS REQUESTED | BLOCKED]

## Executive Summary
[1-2 sentences on whether the implementation satisfies the Definition of Done with sound engineering quality.]

## Findings Table
| Severity | Location (`file:line`) | Description of Issue | Observed Evidence | Recommended Correction |
|---|---|---|---|---|
| Critical | `src/payment.py:84` | Idempotency key omitted in retry path | Duplicate charges on timeout | Pass unique UUID per request |
| Medium   | `src/user.py:120`    | Global dict used for session cache    | Race condition under concurrency | Inject thread-safe cache store |

*(Severity Levels: **Critical** = breaks functionality, security, or data integrity; **High** = violates DoD or architectural contract; **Medium** = maintainability/edge case flaw; **Low** = non-blocking style/clarity suggestion).*

## Observable Verification Audit
- Did all required tests run? [YES / NO / NOT CONFIGURED]
- Is observable evidence documented? [YES / NO]
- Evidence Gaps: [List any criteria declared complete without observable proof]

## Verdict & Next Steps
- [Clear statement: proceed to commit / address Critical and High findings].
```
