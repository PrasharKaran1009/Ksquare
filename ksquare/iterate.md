# KSquare Closed-Loop Iteration Protocol (`KSquare: iterate`)

When a task has measurable expectations or quality targets—and a first-pass implementation is not enough—run `KSquare: iterate` to drive the code systematically toward the goal using a **disciplined keep-or-revert ratchet loop**.

*(Synthesizes backpressure & disk-as-memory from Geoffrey Huntley's Ralph Loop, immutable-evaluator keep/revert ratcheting & experiment logging from Andrej Karpathy's AutoResearch, and bounded structured critique from Anthropic's Evaluator-Optimizer pattern.)*

---

## 1. When to Use (and When NOT to Use)

- **Use `KSquare: iterate` when**:
  - Expectations are **codifiable and measurable** (failing test suites, performance/latency/memory targets, bundle size, Lighthouse/accessibility scores, API contracts, algorithm accuracy, or explicit multi-criterion checklists).
  - Iterative diagnosis, research, and refinement produce real gains beyond a single pass.
- **Do NOT use `KSquare: iterate` when**:
  - The goal is purely subjective (*"make it feel cooler"*) without defined evaluation criteria—define concrete criteria first via `KSquare: init`.
  - The task is a trivial Low-Impact edit—just implement and verify directly.

---

## 2. Three-Role Separation (Anti-Reward-Hacking Guard)

Before round 1 begins, separate and explicitly declare:
1. **The Expectation & Target (`blueprints/status.md`)**: What success looks like (hard metric thresholds + required observable behaviors).
2. **The Immutable Evaluator (Backpressure)**: The exact deterministic command(s) or rubric that score each round (e.g., `npm test`, `pytest`, benchmark script, typecheck + build, or headless visual check).
   - **STRICT LOCK (Rule 12)**: During `KSquare: iterate`, the agent must **never** delete failing tests, weaken assertions, alter benchmark thresholds, or modify the evaluator to manufacture a pass.
3. **The Mutable Scope**: The specific source files/modules the agent is permitted to edit during this loop.

---

## 3. Step-by-Step Ratchet Loop

### Step 0: Establish Baseline & Budget
1. Confirm the **Iteration Budget** with the user (default: **max 5 rounds** per session; user may specify higher for deep optimization).
2. Ensure the working tree is at a clean, known checkpoint (note current commit hash or baseline state).
3. Run the **Locked Evaluator** once to capture the **Baseline Metric** (`round 0`).
4. Initialize or append to **`blueprints/iterations.tsv`** (using Template 10 in `ksquare/templates.md`) with the baseline row.

### Step 1: One Atomic Hypothesis Per Round (Repeat up to Budget)
Never rewrite half the codebase in one round. Each round executes **one focused improvement**:

1. **Diagnose & Search Before Guessing**:
   - Inspect actual failure logs, stack traces, profiler outputs, or failing criteria from the previous round.
   - Read **`blueprints/iterations.tsv`** and **`blueprints/lessons.md`** so you never repeat a previously reverted dead-end.
   - If the root cause or optimal technique is uncertain, actively **search** the codebase, official documentation, or the web (where host tooling permits) for stronger engineering approaches before editing.
2. **State Hypothesis**: Write one sentence predicting *what* you are changing and *why* it should improve the locked metric.
3. **Surgical Edit (Rule 4)**: Apply the minimal, clean change strictly inside the Mutable Scope. No drive-by refactors.
4. **Run Locked Evaluator (Backpressure)**: Execute the exact locked verification command(s) and capture observable output (Rule 5).
5. **Optional Critic Check (For Non-Binary Quality)**: When criteria include architectural or visual fidelity beyond numeric scores, run a quick read-only check (e.g., rendered UI inspection or Mode A isolated critic) before accepting.
6. **Ratchet Decision (`KEEP` vs. `REVERT`)**:
   - **`KEEP`**: The locked metric **strictly improved** or passed new acceptance criteria with zero regressions. Update the active baseline (and checkpoint cleanly).
   - **`REVERT`**: The metric regressed, stayed flat, or crashed. **Immediately revert** the round's edits back to the last `KEEP` state so bad complexity never accumulates.
   - Log every round (`KEEP`, `REVERT`, or `CRASH`) into **`blueprints/iterations.tsv`**. If a non-obvious pitfall caused a `REVERT`, add a condition-keyed entry to **`blueprints/lessons.md`** ("putting up a sign").

### Step 2: Hard Stop Conditions
Exit the loop immediately and report full results when **any** of these occur:
1. **Target Achieved**: All locked expectations pass with observable evidence.
2. **Budget Reached**: Max rounds completed (report exact progress from baseline to best `KEEP`).
3. **Dead-End Guard (Rule 9)**: **2 consecutive rounds** fail to improve (`REVERT`/`CRASH`) on the same blocker—stop, present the ledger (`iterations.tsv`), explain what was tried, and ask the user for direction.
4. **Boundary Trigger (Rule 11)**: Progress requires an unapproved architectural change, missing creative asset, unknown contract, or credential—stop and ask.

---

## 4. Fresh-Context Handoff (Anti-Context-Rot)

Long chats accumulate failed attempts and degrade reasoning. If more rounds are needed after a batch:
1. Update `blueprints/status.md` with the current best metric, remaining unmet criteria, and exact next hypothesis.
2. Ensure `blueprints/iterations.tsv` and `blueprints/lessons.md` record all `KEEP` and `REVERT` attempts.
3. Recommend starting a **fresh chat session** and running `KSquare: iterate` again—disk (`blueprints/` + Git) acts as clean external memory.

### Optional: Outer CLI Loop (For CLI-Capable Hosts)
When running unattended on an isolated Git branch/sandbox with a CLI coding agent (e.g., Claude Code, Codex, Gemini CLI) and a strict deterministic test suite, users may invoke KSquare across fresh contexts using a bounded outer shell loop:
```bash
# Example (bounded to 5 fresh-context iterations; run only on an isolated branch/sandbox)
for i in 1 2 3 4 5; do
  echo "=== KSquare Iteration $i ==="
  # Invoke your host CLI with: "Read blueprints/status.md and blueprints/iterations.tsv, then execute 1 round of KSquare: iterate."
done
```
*(Never run unbounded `while true` loops on main branches or without immutable automated backpressure.)*
