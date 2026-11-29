# 🔲 KSquare
### Portable AI Engineering Intelligence Framework
*Turn any AI coding agent from a prototype generator into a Staff/Principal Systems Architect.*

---

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Multi-Agent Ready](https://img.shields.io/badge/Agents-Antigravity%20%7C%20Claude%20%7C%20Cursor%20%7C%20Copilot-8A2BE2)](https://github.com/PrasharKaran1009/Ksquare)
[![Zero-Install](https://img.shields.io/badge/Run-npx%20instant-success)](https://github.com/PrasharKaran1009/Ksquare)

## 💡 The Core Problem

Modern AI coding agents are phenomenal at generating functional code quickly. However, **functional does not mean properly engineered**. 

When left unguided, agents default to the path of least resistance:
- They store state globally without concurrency safety.
- They swallow exceptions and ignore partial-failure recovery.
- They produce synchronous, CPU/GPU-blocking loops inside web servers.
- They invent dependencies with fatal ABI mismatches or host OS incompatibilities.
- They build shallow "API wrappers" rather than scalable, maintainable systems.

**KSquare** solves this by acting as a **portable cognitive substrate**. Dropped into any repository, it forces AI agents to interrogate requirements, pass code through non-functional engineering lenses, and generate persistent, auditable project blueprints.

---

## ⚡ Instant Summon (Zero Installation)

In **any project directory** on **any machine**, simply run:

```bash
npx github:PrasharKaran1009/Ksquare
```

*(Or install it globally: `npm i -g github:PrasharKaran1009/Ksquare` and run `ksquare`)*

### What happens in 1 second:
1. Injects the gitignored `ksquare/` intelligence engine and templates into your project.
2. Creates the 3-line universal `AGENTS.md` root pointer.
3. Automatically appends `ksquare/` to your `.gitignore` so your repository stays clean.

---

## 🧠 The 7 Engineering Blind-Spot Lenses

Before generating code or blueprints, KSquare forces agents through 7 non-negotiable architectural dimensions:

1. **Concurrency & State Isolation**: Prevents global mutable state, shared file collisions, and race conditions.
2. **Reliability & Partial Failure**: Enforces clean failure boundaries when models, native binaries, or workers crash midway.
3. **Performance & Computational Complexity**: Scrutinizes asymptotic complexity ($O(N)$ vs $O(N^2)$), memory overhead, and unbuffered I/O.
4. **Security & Data Integrity**: Audits input boundaries, secret leaks, and memory safety.
5. **Host Environment & Binary Portability**: Pre-flight verification of compiled binaries, host OS compatibility, and library ABI bindings (e.g., NumPy 2.x C-extension clashes).
6. **Error Observability & Diagnosability**: Enforces structured, actionable errors over generic swallowed exceptions.
7. **Future Extensibility & Modularity**: Guarantees clean component decoupling (UI $\leftrightarrow$ Orchestrator $\leftrightarrow$ Compute Engine).

---

## 📂 The Two-Tier Architecture

KSquare operates on a strict separation of **Engine vs. Living State**:

```text
my-project/
├── .gitignore          <-- Ignores ksquare/
├── AGENTS.md           <-- Universal 3-line pointer (auto-loaded, ~40 tokens)
│
├── ksquare/            <-- THE ENGINE (gitignored, portable, zero repo bloat)
│   ├── KSQUARE.md      <-- 13 core operating rules and reasoning protocols
│   ├── intake.md       <-- Pre-flight diagnostics and 5-question interview
│   ├── scan.md         <-- Read-only audit with 4 strict status states
│   └── templates.md    <-- Standardized markdown blueprints templates
│
└── blueprints/         <-- THE LIVING STATE (committed to git, self-contained)
    ├── status.md       <-- Active stage, scale target, and 3-session context log
    ├── system_design.md<-- Architecture contracts, component boundaries & data flow
    ├── roadmap.md      <-- Milestones driven by numerical upgrade triggers
    ├── scan_report.md  <-- Evidence-backed audit reports (Observed vs. Inferred)
    └── documentation/  <-- Deep-dive domain research, models & concurrency specs
```

---

## 🚀 How to Use It with an AI Agent

### 1. Initialize a Project
In your AI coding agent (Antigravity, Claude Code, Cursor, Copilot), type:
```text
KSquare: init
```
- **New Project**: The agent conducts a focused 5-question interview to extract ambition, scale targets, and non-goals.
- **Existing Project**: The agent runs pre-flight diagnostics (testing imports, checking dependency ABI clashes, validating host OS binary compatibility), audits existing debt, and generates your initial `blueprints/` directory.

### 2. Routine Daily Development
When asking the agent to implement features or fix bugs, the agent:
- Reads `blueprints/status.md` first to stay aligned with current stage targets.
- Preserves context across new chat sessions using the built-in `Recent Session Log`.
- Respects conditional loading (pure explanations cost 0 token overhead).

### 3. Run Periodic Read-Only Audits
Before major releases or after writing new modules, command:
```text
KSquare: scan
```
The agent executes an audit that is **strictly read-only**:
- It runs real project tests/linters and records exact exit codes.
- It logs findings using strict evidence: `Observed (file:line) | Inferred Risk | Impact at Scale | Verification`.
- It outputs one of 4 clear status states:
  - `STATUS: INITIALIZED`
  - `STATUS: NOMINAL`
  - `STATUS: ISSUES OBSERVED`
  - `STATUS: VERIFICATION INCOMPLETE`

---

## 🎓 The Algorithm Mentorship Workflow

KSquare includes a built-in pedagogical challenge loop:
- When a complex problem arises, the agent proposes an algorithm entry and waits for approval.
- It implements a **`reference`** solution in code and creates:
  - `spec.md`: Formal problem constraints, $O(N)$ targets, and test contracts (without revealing the algorithm name).
  - `learning.md`: Explains the standard algorithm name, mathematical proof, and trade-offs ("read after trying").
- You can build your **`experimental`** solution in code. Only when it passes the verification tests does it swap into the **`active`** codebase!

---

## 🛠️ Cross-Agent Compatibility

KSquare is designed to work with any modern LLM coding assistant:
- **Google Antigravity / Gemini**: Auto-loads root `AGENTS.md`.
- **Claude Code**: Uses `CLAUDE.md` / `AGENTS.md` context loading.
- **Cursor**: Supported natively via `.cursorrules` or project rules.
- **GitHub Copilot**: Reads standard root markdown instructions.

---

## 📄 License

MIT License © 2026 [Karan Prashar](https://github.com/PrasharKaran1009)
