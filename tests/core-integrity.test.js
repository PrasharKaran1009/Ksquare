'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const { validateRepository, checkCodeFences, findDuplicateH2Headings } = require('../scripts/validate-core');

const REPO_ROOT = path.resolve(__dirname, '..');

test('all core KSquare V2 protocol integrity checks pass', () => {
  const { passed, checks } = validateRepository(REPO_ROOT);
  const failures = checks.filter(c => !c.ok);
  assert.equal(
    passed,
    true,
    `Failed checks:\n${failures.map(f => `- ${f.name}: ${f.detail || 'failed'}`).join('\n')}`
  );
});

test('checkCodeFences supports 4-backtick fences wrapping 3-backtick blocks and flags unclosed fences', () => {
  const valid = '````markdown\n# Title\n```js\nconst x = 1;\n```\n````\n';
  assert.deepEqual(checkCodeFences(valid), []);

  const unclosed = '```markdown\n# Title\n';
  assert.equal(checkCodeFences(unclosed).length, 1);
});

test('findDuplicateH2Headings detects duplicate headings outside code fences only', () => {
  const clean = '## 1. Intro\n```md\n## 1. Intro\n```\n## 2. Next\n';
  assert.deepEqual(findDuplicateH2Headings(clean), []);

  const duplicated = '## 1. Intro\nText\n## 1. Intro\nMore text\n';
  assert.equal(findDuplicateH2Headings(duplicated).length, 1);
});

test('docs/architecture.svg is well-formed SVG and references real modules', () => {
  const svgPath = path.join(REPO_ROOT, 'docs', 'architecture.svg');
  assert.ok(fs.existsSync(svgPath), 'docs/architecture.svg must exist');
  const svg = fs.readFileSync(svgPath, 'utf8');
  assert.ok(svg.startsWith('<svg '), 'SVG must begin with <svg>');
  assert.ok(svg.trimEnd().endsWith('</svg>'), 'SVG must end with </svg>');
  assert.ok(svg.includes('bin/ksquare.js'));
  assert.ok(svg.includes('lib/installer.js'));
  assert.ok(svg.includes('KSQUARE.md'));
  assert.ok(svg.includes('AGENTS.md'));
});
