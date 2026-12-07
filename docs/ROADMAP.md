# KSquare — Engineering Roadmap

## Immediate / Human-Approved Housekeeping
- [ ] **Remove unrelated tracked scratch file (`ks.txt`)**: Run `git rm ks.txt` after confirming no further reference is needed (already excluded from `npx` packaging via `package.json` `"files"`).
- [ ] **Commit & push V2.0.0 hardening changes** after human review of `git diff`.

---

## Short-Term (V2.x — Empirical Validation & CI)
- [ ] **GitHub Actions CI Workflow**: Add `.github/workflows/ci.yml` running `npm run check` across Node 18, 20, and 24 on Windows, Linux, and macOS.
- [ ] **Controlled V2 Pilot Benchmark**: Run the 3-condition comparison (Vanilla vs. KSquare V1 vs. KSquare V2) across frontend, backend concurrency, data pipeline, and scale-sensitivity tasks to empirically measure defect escape rate, asset-boundary adherence, and token overhead.
- [ ] **Optional Deterministic Hook Pack**: Provide optional, opt-in Git pre-commit hooks or scripts that deterministically flag `PLACEHOLDER_ASSET` markers or deleted test files (backing Markdown rules with hard sensors).

---

## Medium-Term (V3 — Multi-Host Adapters & Packaging)
- [ ] **Host-Specific Thin Adapters**: Support optional generation of `CLAUDE.md`, `GEMINI.md`, or `.cursor/rules/ksquare.mdc` pointing cleanly to one canonical routing block.
- [ ] **npm Registry Publication**: Publish `ksquare` directly to npm (`npx ksquare`) alongside GitHub `npx github:PrasharKaran1009/Ksquare`.
- [ ] **Optional Integration Guides**: Document non-mandatory recipes for pairing KSquare with local LSP servers (e.g., Serena MCP) and headless browser visual verifiers.
