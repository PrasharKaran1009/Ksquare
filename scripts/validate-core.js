'use strict';

const fs = require('fs');
const path = require('path');
const { AGENTS_BLOCK } = require('../lib/installer');

const ROOT_DIR = path.resolve(__dirname, '..');
const KSQUARE_DIR = path.join(ROOT_DIR, 'ksquare');
const REQUIRED_ENGINE_FILES = [
  'KSQUARE.md',
  'intake.md',
  'audit.md',
  'iterate.md',
  'scan.md',
  'review.md',
  'templates.md',
];
const BANNED_LEAKAGE_PATTERNS = [
  /react-specific/i,
  /vue-specific/i,
  /aspect-ratio:\s*16\/9/i,
  /postgresql-only/i,
  /next\.js\s+only/i,
];

/**
 * Validate Markdown fenced code blocks (tracking backtick counts so 4-backtick outer fences work).
 * Returns an array of issues found (empty when valid).
 * @param {string} content
 * @returns {string[]}
 */
function checkCodeFences(content) {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  let openFenceLen = 0;
  let openFenceLine = 0;
  const issues = [];

  for (let i = 0; i < lines.length; i += 1) {
    const trimmed = lines[i].trimStart();
    const match = trimmed.match(/^(`{3,})(.*)$/);
    if (!match) continue;

    const tickLen = match[1].length;
    const rest = match[2].trim();

    if (openFenceLen === 0) {
      openFenceLen = tickLen;
      openFenceLine = i + 1;
    } else if (tickLen === openFenceLen && rest.length === 0) {
      openFenceLen = 0;
      openFenceLine = 0;
    } else if (tickLen > openFenceLen) {
      issues.push(`Line ${i + 1}: fence of length ${tickLen} appears inside shorter fence opened at line ${openFenceLine}`);
    }
  }

  if (openFenceLen > 0) {
    issues.push(`Unclosed code fence opened at line ${openFenceLine} (length ${openFenceLen})`);
  }

  return issues;
}

/**
 * Find duplicate level-2 headings (`## ...`) outside fenced code blocks.
 * @param {string} content
 * @returns {string[]}
 */
function findDuplicateH2Headings(content) {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  let openFenceLen = 0;
  const seen = new Map();
  const duplicates = [];

  for (let i = 0; i < lines.length; i += 1) {
    const trimmed = lines[i].trimStart();
    const fence = trimmed.match(/^(`{3,})(.*)$/);
    if (fence) {
      if (openFenceLen === 0) {
        openFenceLen = fence[1].length;
      } else if (fence[1].length === openFenceLen && fence[2].trim().length === 0) {
        openFenceLen = 0;
      }
      continue;
    }

    if (openFenceLen > 0) continue;

    if (/^##\s+/.test(trimmed)) {
      const heading = trimmed.trim();
      if (seen.has(heading)) {
        duplicates.push(`Duplicate H2 "${heading}" at line ${i + 1} (first seen line ${seen.get(heading)})`);
      } else {
        seen.set(heading, i + 1);
      }
    }
  }

  return duplicates;
}

/**
 * Run all KSquare V2 repository integrity checks.
 * @param {string} [rootDir]
 * @returns {{ passed: boolean, checks: Array<{ name: string, ok: boolean, detail?: string }> }}
 */
function validateRepository(rootDir = ROOT_DIR) {
  const ksquareDir = path.join(rootDir, 'ksquare');
  const checks = [];
  const contents = {};

  for (const file of REQUIRED_ENGINE_FILES) {
    const fullPath = path.join(ksquareDir, file);
    const exists = fs.existsSync(fullPath);
    checks.push({
      name: `Engine file exists: ksquare/${file}`,
      ok: exists,
      detail: exists ? undefined : `Missing ${fullPath}`,
    });
    if (exists) {
      contents[file] = fs.readFileSync(fullPath, 'utf8');
    }
  }

  for (const [file, text] of Object.entries(contents)) {
    const fenceIssues = checkCodeFences(text);
    checks.push({
      name: `Balanced code fences: ksquare/${file}`,
      ok: fenceIssues.length === 0,
      detail: fenceIssues.join('; ') || undefined,
    });

    const dupHeadings = findDuplicateH2Headings(text);
    checks.push({
      name: `No duplicate H2 headings: ksquare/${file}`,
      ok: dupHeadings.length === 0,
      detail: dupHeadings.join('; ') || undefined,
    });

    const leaks = BANNED_LEAKAGE_PATTERNS.filter(re => re.test(text)).map(re => re.toString());
    checks.push({
      name: `Project-agnostic core (no leakage): ksquare/${file}`,
      ok: leaks.length === 0,
      detail: leaks.length ? `Matched: ${leaks.join(', ')}` : undefined,
    });
  }

  const ks = contents['KSQUARE.md'] || '';
  const ruleMatches = ks.match(/^\d+\.\s+\*\*[^*]+\*\*:/gm) || [];
  checks.push({
    name: 'KSQUARE.md declares and contains exactly 12 core operating rules',
    ok: ks.includes('follow these 12 rules:') && ruleMatches.length === 12,
    detail: `Found ${ruleMatches.length} numbered bold-colon rules (expected 12; 7 lenses + 7 questions use distinct structure? Let's verify in section 3)`,
  });

  // Refine check to inspect strictly Section 3 ("## 3. Core Operating Rules")
  const sec3Match = ks.match(/## 3\. Core Operating Rules([\s\S]*?)---/);
  const sec3Rules = sec3Match ? (sec3Match[1].match(/^\d+\.\s+\*\*/gm) || []) : [];
  checks[checks.length - 1] = {
    name: 'KSQUARE.md Section 3 declares and contains exactly 12 core operating rules',
    ok: ks.includes('follow these 12 rules:') && sec3Rules.length === 12,
    detail: sec3Rules.length === 12 ? undefined : `Found ${sec3Rules.length} rules in Section 3`,
  };

  const auditText = contents['audit.md'] || '';
  const iterateText = contents['iterate.md'] || '';
  const intakeText = contents['intake.md'] || '';
  const templatesText = contents['templates.md'] || '';

  const requiredSnippets = [
    ['All 5 commands (init, audit, iterate, scan, review) documented in KSQUARE.md', ['KSquare: init', 'KSquare: audit', 'KSquare: iterate', 'KSquare: scan', 'KSquare: review'].every(c => ks.includes(c))],
    ['7-question pre-decision check present', ks.includes('7-question check') && ks.includes('Is a simpler solution sufficient?')],
    ['Process Proportionality tiers (LOW/MEDIUM/HIGH) present', ['LOW IMPACT', 'MEDIUM IMPACT', 'HIGH IMPACT'].every(t => ks.includes(t))],
    ['Rule 4 Surgical Changes + Karpathy attribution present', ks.includes('4. **Surgical Changes**') && ks.includes('Andrej Karpathy')],
    ['Rule 5 Observable Evidence over exit code 0 present', ks.includes('Never claim a requirement is satisfied solely because a command returned exit code 0')],
    ['Rule 9 Bounded Recovery present', ks.includes('9. **Bounded Recovery**') && ks.includes('After 2 consecutive failed recovery attempts')],
    ['Rule 11 Stop-or-Ask & Asset Boundary present', ks.includes('11. **Boundary & Feasibility Discipline') && ks.includes('Never silently fabricate')],
    ['Rule 12 Anti-Reward-Hacking present', ks.includes('12. **Anti-Reward-Hacking Protection**')],
    ['Visual inspection fallback present', ks.includes('a passing build does not prove visual correctness')],
    ['Core promotion gate (>=2 projects + human approval) present', ks.includes('unrelated projects') && ks.includes('human explicitly approves')],
    ['New-project Co-Design + 10 Pillars present in ksquare/intake.md', intakeText.includes('Interactive Co-Design') && intakeText.includes('10 Engineering Quality Pillars') && intakeText.includes('Expectation Sheet')],
    ['All 10 Engineering Quality Pillars + 15 Phases present in ksquare/audit.md', auditText.includes('10 Engineering Quality Pillars') && auditText.includes('10. **Scalable API') && auditText.includes('FINAL_ENGINEERING_REPORT.md')],
    ['Closed-loop ratchet (immutable evaluator, KEEP/REVERT, iterations.tsv, fresh handoff) in ksquare/iterate.md', ['Immutable Evaluator', 'KEEP', 'REVERT', 'iterations.tsv', 'Fresh-Context Handoff'].every(k => iterateText.includes(k))],
    ['Review Mode A & Mode B present in ksquare/review.md', (contents['review.md'] || '').includes('Mode A:') && (contents['review.md'] || '').includes('Mode B:')],
    ['Templates include Locked Expectations, DoD, ADR, Lessons, iterations.tsv, Verification Strategy', ['Locked Expectations & Target Metrics', 'Definition of Done (DoD)', 'ADR-[NUMBER]', 'LESSON-[NUMBER]', 'iterations.tsv', 'Verification Strategy'].every(k => templatesText.includes(k))],
  ];

  for (const [name, ok] of requiredSnippets) {
    checks.push({ name, ok });
  }

  const rootAgentsPath = path.join(rootDir, 'AGENTS.md');
  const rootAgentsText = fs.existsSync(rootAgentsPath)
    ? fs.readFileSync(rootAgentsPath, 'utf8').replace(/\r\n/g, '\n')
    : '';
  checks.push({
    name: 'Root AGENTS.md matches lib/installer.js AGENTS_BLOCK exactly',
    ok: rootAgentsText === AGENTS_BLOCK,
    detail: rootAgentsText === AGENTS_BLOCK ? undefined : 'AGENTS.md differs from AGENTS_BLOCK',
  });

  const passed = checks.every(c => c.ok);
  return { passed, checks };
}

if (require.main === module) {
  const { passed, checks } = validateRepository();
  for (const check of checks) {
    const icon = check.ok ? 'PASS' : 'FAIL';
    const suffix = check.detail ? ` (${check.detail})` : '';
    console.log(`  [${icon}] ${check.name}${suffix}`);
  }
  if (!passed) {
    console.error('\nCore protocol validation FAILED.');
    process.exit(1);
  }
  console.log(`\nAll ${checks.length} core protocol checks PASSED.`);
}

module.exports = {
  REQUIRED_ENGINE_FILES,
  checkCodeFences,
  findDuplicateH2Headings,
  validateRepository,
};
