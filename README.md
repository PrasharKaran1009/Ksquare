# 🔲 KSquare (V2)
### Portable AI Engineering Intelligence Framework
*Turn any AI coding agent from a prototype generator into a disciplined Staff/Principal Systems Architect.*

---

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Multi-Agent Ready](https://img.shields.io/badge/Agents-Antigravity%20%7C%20Claude%20%7C%20Cursor%20%7C%20Copilot-8A2BE2)](https://github.com/PrasharKaran1009/Ksquare)
[![Zero-Install](https://img.shields.io/badge/Run-npx%20instant-success)](https://github.com/PrasharKaran1009/Ksquare)

## 💡 The Core Problem

Modern frontier AI models possess vast software engineering knowledge, but when operating inside real repositories, their practical behavior frequently resembles that of an inexperienced junior developer:
- They implement before adequately investigating existing code.
- They settle for the first plausible approach rather than exploring trade-offs.
- They fake missing creative assets or external dependencies with procedural hacks.
- They treat a simple `exit code 0` as proof of architectural correctness.
- They over-engineer simple tasks and under-engineer complex boundaries.
- They fail to independently review their own changes.

**KSquare V2** bridges this gap. Operating as a **portable, project-agnostic engineering intelligence framework**, it provides the missing cognitive scaffolding: process proportionality, pre-implementation Definitions of Done, boundary discipline, observable evidence verification, and independent review.

---

## ⚡ Instant Summon (Zero Installation)

In **any project directory** on **any machine**, simply run:

```bash
npx github:PrasharKaran1009/Ksquare
```

*(Or install it globally: `npm i -g github:PrasharKaran1009/Ksquare` and run `ksquare`)*

### What happens in 1 second:
1. Injects the gitignored `ksquare/` intelligence engine and templates into your project.
2. Creates the lightweight universal `AGENTS.md` root pointer.
3. Automatically appends `ksquare/` to your `.gitignore` so your repository stays clean.

---

## 🧠 The Six V2 Engineering Capabilities

1. **Project Context Intelligence (`ksquare/intake.md`)**:
   Captures project stage (`prototype` vs. `production`), primary objectives, scale targets, and existing constraints during pre-flight diagnostics. Distinguishes User Requirements, Observed Facts, Assumptions, and Recommendations.
2. **Process Proportionality & Engineering Decisions (`ksquare/KSQUARE.md`)**:
   Scales process to impact:
   - *Low Impact*: Direct execution, zero unnecessary ceremonies.
   - *Medium Impact*: Lightweight Definition of Done and recorded assumptions.
   - *High Impact*: Architecture deliberation, trade-off matrices, and Architecture Decision Records in `blueprints/decisions/`.
3. **Boundary & Feasibility Discipline (Stop-or-Ask)**:
   Clear rules for missing dependencies:
   - *Internal Code*: Investigate and implement; never mock internal code to avoid understanding.
   - *External APIs with Known Contracts*: Decoupled, labeled mocks permitted with recorded integration requirements.
   - *Unknown Contracts / Assets / Keys*: Stop and ask. Never procedurally fake creative assets or credentials.
4. **Observable Verification & Anti-Reward-Hacking (`ksquare/scan.md`)**:
   Rule 5 rewritten: *Never claim a requirement is satisfied solely because a command returned exit code 0.* Requires observable artifact and behavioral evidence. Forbids deleting tests, weakening assertions, or hardcoding return values.
5. **Task-Level Independent Review (`ksquare/review.md`)**:
   Dedicated command (`KSquare: review`). Dispatches an isolated read-only reviewer (subagent or standalone packet) evaluating diffs against the Definition of Done across 8 dimensions.
6. **Controlled Project Lessons (`blueprints/lessons.md`)**:
   Condition-keyed failure tracking (`Trigger Condition -> Root Cause -> Corrective Approach`). Prevents memory bloat; requires multi-project evidence and explicit human approval before core promotion.

---

## 📂 The Two-Tier Architecture

KSquare operates on a strict separation of **Engine vs. Living State**:

```text
my-project/
├── .gitignore          <-- Ignores ksquare/
├── AGENTS.md           <-- Lightweight universal pointer (auto-loaded)
│
├── ksquare/            <-- THE UNIVERSAL ENGINE (gitignored, portable, zero repo bloat)
│   ├── KSQUARE.md      <-- Core operating rules, process proportionality & reasoning protocols
│   ├── intake.md       <-- Pre-flight diagnostics and context discovery
│   ├── scan.md         <-- Read-only audit with 4 strict status states
│   ├── review.md       <-- Task-level independent quality review workflow
│   └── templates.md    <-- Standardized markdown blueprint templates
│
└── blueprints/         <-- THE LIVING STATE (committed to git, self-contained)
    ├── status.md       <-- Operating context, active Definition of Done, and 3-session log
    ├── system_design.md<-- Component boundaries, data flow & Verification Strategy
    ├── roadmap.md      <-- Milestones driven by numerical upgrade triggers
    ├── scan_report.md  <-- Evidence-backed audit reports (Observed vs. Inferred)
    ├── decisions/      <-- (Optional) High-impact Architecture Decision Records (ADRs)
    ├── lessons.md      <-- (Optional) Condition-keyed project failure patterns
    └── documentation/  <-- (Optional) Deep-dive domain research, models & concurrency specs
```

---

## 🚀 The Three Invocation Commands

### 1. Initialize a Project
```text
KSquare: init
```
Runs pre-flight diagnostics, establishes project stage (`prototype` or `production`), asks at most 3–5 clarifying questions, discovers existing test infrastructure, and generates the initial `blueprints/` directory.

### 2. Run a Read-Only System Audit
```text
KSquare: scan
```
Performs a strictly read-only audit of repo progress, verifies blueprint consistency, audits core leakage and test integrity, executes discovered verification tools, and writes `blueprints/scan_report.md` with one of 4 strict states:
- `STATUS: INITIALIZED`
- `STATUS: NOMINAL`
- `STATUS: ISSUES OBSERVED`
- `STATUS: VERIFICATION INCOMPLETE`

### 3. Conduct an Independent Task Review
```text
KSquare: review
```
Evaluates completed implementation against the original task and Definition of Done across 8 dimensions (requirements, defects, architecture, edge cases, complexity, assumptions, security, evidence gaps) using an isolated read-only subagent or standalone review packet.

---

## 🎓 The Algorithm Mentorship Workflow

When an algorithmic challenge arises:
- The agent proposes an entry and waits for approval.
- It builds a **`reference`** solution in code and creates:
  - `spec.md`: Formal problem constraints, $O(N)$ targets, and test contracts (without revealing the algorithm name).
  - `learning.md`: Explains the standard algorithm name, mathematical proof, and trade-offs ("read after trying").
- You can build your **`experimental`** solution in code. Only when it passes the verification tests does it swap into the **`active`** codebase.

---

## 🛠️ Cross-Agent Compatibility & Optional Integrations

KSquare requires zero paid APIs or external dependencies and works with any modern LLM coding assistant:
- **Google Antigravity / Gemini**: Auto-loads root `AGENTS.md`, supports native isolated subagent review.
- **Claude Code**: Uses `CLAUDE.md` / `AGENTS.md` context loading and subagent review.
- **Cursor**: Supported natively via project rules or `AGENTS.md`.
- **GitHub Copilot**: Reads standard root markdown instructions.

*Optional enhancements*: Local LSP/code-navigation servers (such as Serena MCP) or headless browser verifiers can be paired with KSquare for stronger code search and visual checks, but are never required.

---

## 📄 License

MIT License © 2026 [Karan Prashar](https://github.com/PrasharKaran1009)
