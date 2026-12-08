'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const {
  START_MARKER,
  END_MARKER,
  VERSION_FILENAME,
  AGENTS_BLOCK,
  installKsquare,
  syncAgentsPointer,
  ensureGitignoreEntry,
  parseCliArgs,
} = require('../lib/installer');

const REPO_ROOT = path.resolve(__dirname, '..');
const BIN_PATH = path.join(REPO_ROOT, 'bin', 'ksquare.js');

function makeTempDir(prefix = 'ksquare-test-') {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

function removeDir(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
}

test('fresh installation copies engine files, creates bounded AGENTS.md, and creates .gitignore', () => {
  const targetDir = makeTempDir();
  try {
    const res = installKsquare({ sourceDir: REPO_ROOT, targetDir });

    assert.equal(res.dryRun, false);
    assert.deepEqual(res.copiedFiles, [
      'KSQUARE.md',
      'audit.md',
      'intake.md',
      'iterate.md',
      'review.md',
      'scan.md',
      'templates.md',
    ]);
    assert.equal(res.agentsAction, 'created');
    assert.equal(res.gitignoreAction, 'created');

    const agents = fs.readFileSync(path.join(targetDir, 'AGENTS.md'), 'utf8');
    assert.equal(agents, AGENTS_BLOCK);

    const gitignore = fs.readFileSync(path.join(targetDir, '.gitignore'), 'utf8');
    assert.match(gitignore, /^ksquare\/$/m);
  } finally {
    removeDir(targetDir);
  }
});

test('re-running installation is idempotent and leaves AGENTS.md and .gitignore unchanged', () => {
  const targetDir = makeTempDir();
  try {
    installKsquare({ sourceDir: REPO_ROOT, targetDir });
    const second = installKsquare({ sourceDir: REPO_ROOT, targetDir });

    assert.equal(second.agentsAction, 'unchanged');
    assert.equal(second.gitignoreAction, 'unchanged');
  } finally {
    removeDir(targetDir);
  }
});

test('syncAgentsPointer preserves custom user rules across initial append and subsequent upgrades', () => {
  const targetDir = makeTempDir();
  try {
    const agentsPath = path.join(targetDir, 'AGENTS.md');
    const customTop = '# My Project Rules\n- Always run pytest before commit.\n- Mention KSquare only in docs.\n';
    fs.writeFileSync(agentsPath, customTop, 'utf8');

    // First install appends bounded block without deleting user rules (even though "KSquare" appears in prose!)
    const first = syncAgentsPointer(targetDir);
    assert.equal(first.action, 'appended');
    const afterFirst = fs.readFileSync(agentsPath, 'utf8');
    assert.ok(afterFirst.includes('Always run pytest before commit.'));
    assert.ok(afterFirst.includes(START_MARKER));
    assert.ok(afterFirst.includes(END_MARKER));

    // Simulate outdated KSquare block + user content added below it
    const withOutdated = afterFirst
      .replace('surgical changes, ', '')
      + '\n## Team Footer\n- Contact #platform-eng.\n';
    fs.writeFileSync(agentsPath, withOutdated, 'utf8');

    const second = syncAgentsPointer(targetDir);
    assert.equal(second.action, 'updated-block');
    const afterSecond = fs.readFileSync(agentsPath, 'utf8');
    assert.ok(afterSecond.includes('Always run pytest before commit.'));
    assert.ok(afterSecond.includes('Contact #platform-eng.'));
    assert.ok(afterSecond.includes('surgical changes'));
  } finally {
    removeDir(targetDir);
  }
});

test('syncAgentsPointer cleanly migrates legacy standalone KSquare AGENTS.md', () => {
  const targetDir = makeTempDir();
  try {
    const agentsPath = path.join(targetDir, 'AGENTS.md');
    const legacy = [
      '# Repository Intelligence',
      'This project is governed by KSquare engineering methodology.',
      '- For tasks that change code or features, read `blueprints/status.md` first.',
      '- For framework initialization, invoke `ksquare/KSQUARE.md`.',
      '',
    ].join('\n');
    fs.writeFileSync(agentsPath, legacy, 'utf8');

    const res = syncAgentsPointer(targetDir);
    assert.equal(res.action, 'migrated-legacy');
    assert.equal(fs.readFileSync(agentsPath, 'utf8'), AGENTS_BLOCK);
  } finally {
    removeDir(targetDir);
  }
});

test('ensureGitignoreEntry uses line-anchored matching (not fooled by comments or substrings)', () => {
  const targetDir = makeTempDir();
  try {
    const giPath = path.join(targetDir, '.gitignore');
    fs.writeFileSync(giPath, '# ksquare/ comment only\nmy-ksquare/\nnode_modules/', 'utf8');

    const first = ensureGitignoreEntry(targetDir);
    assert.equal(first.action, 'updated');

    const content = fs.readFileSync(giPath, 'utf8');
    assert.match(content, /^ksquare\/$/m);
    assert.ok(content.includes('my-ksquare/'));

    const second = ensureGitignoreEntry(targetDir);
    assert.equal(second.action, 'unchanged');
  } finally {
    removeDir(targetDir);
  }
});

test('installKsquare refuses self-installation into KSquare source repository', () => {
  assert.throws(
    () => installKsquare({ sourceDir: REPO_ROOT, targetDir: REPO_ROOT }),
    /Refusing to install KSquare into its own source repository/
  );
});

test('installKsquare throws if source ksquare directory is missing', () => {
  const fakeSource = makeTempDir('ksquare-empty-src-');
  const targetDir = makeTempDir('ksquare-target-');
  try {
    assert.throws(
      () => installKsquare({ sourceDir: fakeSource, targetDir }),
      /source engine directory not found/i
    );
  } finally {
    removeDir(fakeSource);
    removeDir(targetDir);
  }
});

test('dry-run computes actions without creating or modifying any files', () => {
  const targetDir = makeTempDir();
  try {
    const res = installKsquare({ sourceDir: REPO_ROOT, targetDir, dryRun: true });
    assert.equal(res.dryRun, true);
    assert.equal(res.copiedFiles.length, 7);
    assert.equal(res.agentsAction, 'created');
    assert.equal(res.gitignoreAction, 'created');
    assert.deepEqual(fs.readdirSync(targetDir), []);
  } finally {
    removeDir(targetDir);
  }
});

test('parseCliArgs handles flags and rejects invalid arguments', () => {
  assert.deepEqual(parseCliArgs(['--help']), {
    help: true,
    version: false,
    dryRun: false,
    update: false,
    targetDir: null,
  });
  assert.deepEqual(parseCliArgs(['-v']), {
    help: false,
    version: true,
    dryRun: false,
    update: false,
    targetDir: null,
  });
  assert.deepEqual(parseCliArgs(['update', '--dry-run', '--target', './demo']), {
    help: false,
    version: false,
    dryRun: true,
    update: true,
    targetDir: './demo',
  });
  assert.deepEqual(parseCliArgs(['--update', '--target=./demo']), {
    help: false,
    version: false,
    dryRun: false,
    update: true,
    targetDir: './demo',
  });
  assert.deepEqual(parseCliArgs(['-u']), {
    help: false,
    version: false,
    dryRun: false,
    update: true,
    targetDir: null,
  });
  assert.throws(() => parseCliArgs(['--unknown']), /Unknown argument/);
  assert.throws(() => parseCliArgs(['--target']), /requires a directory path/);
});

test('updating a legacy v1 project prunes stale engine files, stamps version, migrates AGENTS.md, and preserves blueprints', () => {
  const targetDir = makeTempDir('ksquare-legacy-');
  try {
    // Simulate older KSquare v1 install + existing blueprints/ + stale engine file
    fs.mkdirSync(path.join(targetDir, 'ksquare', 'deprecated_dir'), { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'ksquare', 'KSQUARE.md'), '# Old V1\n', 'utf8');
    fs.writeFileSync(path.join(targetDir, 'ksquare', 'old_removed_file.md'), 'stale', 'utf8');
    fs.writeFileSync(path.join(targetDir, 'ksquare', 'deprecated_dir', 'obsolete.md'), 'stale', 'utf8');

    fs.mkdirSync(path.join(targetDir, 'blueprints'), { recursive: true });
    const statusPath = path.join(targetDir, 'blueprints', 'status.md');
    fs.writeFileSync(statusPath, '# Project Status\nKeep me intact!\n', 'utf8');

    fs.writeFileSync(
      path.join(targetDir, 'AGENTS.md'),
      '# Repository Intelligence\nThis project is governed by KSquare engineering methodology.\n',
      'utf8'
    );

    // Dry run first: reports stale files without deleting them
    const dryRes = installKsquare({ sourceDir: REPO_ROOT, targetDir, update: true, dryRun: true });
    assert.equal(dryRes.mode, 'update');
    assert.equal(dryRes.previousVersion, 'legacy');
    assert.deepEqual(dryRes.removedFiles, ['deprecated_dir/obsolete.md', 'old_removed_file.md']);
    assert.equal(dryRes.preservedBlueprints, true);
    assert.ok(fs.existsSync(path.join(targetDir, 'ksquare', 'old_removed_file.md')));

    // Actual update
    const res = installKsquare({ sourceDir: REPO_ROOT, targetDir, update: true });
    assert.equal(res.mode, 'update');
    assert.equal(res.previousVersion, 'legacy');
    assert.equal(res.targetVersion, '2.0.0');
    assert.deepEqual(res.removedFiles, ['deprecated_dir/obsolete.md', 'old_removed_file.md']);
    assert.equal(res.agentsAction, 'migrated-legacy');
    assert.equal(res.preservedBlueprints, true);

    assert.equal(fs.existsSync(path.join(targetDir, 'ksquare', 'old_removed_file.md')), false);
    assert.equal(fs.existsSync(path.join(targetDir, 'ksquare', 'deprecated_dir')), false);
    assert.equal(fs.readFileSync(path.join(targetDir, 'ksquare', VERSION_FILENAME), 'utf8').trim(), '2.0.0');
    assert.equal(fs.readFileSync(statusPath, 'utf8'), '# Project Status\nKeep me intact!\n');
  } finally {
    removeDir(targetDir);
  }
});

test('CLI binary supports --version, --help, --target installation, and update end-to-end', () => {
  const versionOut = execFileSync(process.execPath, [BIN_PATH, '--version'], { encoding: 'utf8' }).trim();
  assert.equal(versionOut, '2.0.0');

  const helpOut = execFileSync(process.execPath, [BIN_PATH, '--help'], { encoding: 'utf8' });
  assert.match(helpOut, /Usage:/);
  assert.match(helpOut, /update/);

  const targetDir = makeTempDir();
  try {
    const installOut = execFileSync(process.execPath, [BIN_PATH, '--target', targetDir], { encoding: 'utf8' });
    assert.match(installOut, /Synced 7 engine files/);
    assert.ok(fs.existsSync(path.join(targetDir, 'ksquare', 'KSQUARE.md')));
    assert.ok(fs.existsSync(path.join(targetDir, 'ksquare', 'audit.md')));
    assert.ok(fs.existsSync(path.join(targetDir, 'ksquare', 'iterate.md')));
    assert.ok(fs.existsSync(path.join(targetDir, 'AGENTS.md')));
    assert.ok(fs.existsSync(path.join(targetDir, '.gitignore')));

    // Simulate older version stamp + stale file + blueprints/, then run CLI `update`
    fs.writeFileSync(path.join(targetDir, 'ksquare', VERSION_FILENAME), '1.0.0\n', 'utf8');
    fs.writeFileSync(path.join(targetDir, 'ksquare', 'stale.md'), 'old', 'utf8');
    fs.mkdirSync(path.join(targetDir, 'blueprints'), { recursive: true });

    const updateOut = execFileSync(process.execPath, [BIN_PATH, 'update', '--target', targetDir], { encoding: 'utf8' });
    assert.match(updateOut, /Updating KSquare \(v1\.0\.0 -> v2\.0\.0\)/);
    assert.match(updateOut, /Removed 1 stale engine file/);
    assert.match(updateOut, /Preserved existing blueprints\//);
    assert.equal(fs.existsSync(path.join(targetDir, 'ksquare', 'stale.md')), false);
  } finally {
    removeDir(targetDir);
  }
});
