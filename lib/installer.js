'use strict';

const fs = require('fs');
const path = require('path');

const START_MARKER = '<!-- KSQUARE:START -->';
const END_MARKER = '<!-- KSQUARE:END -->';

const AGENTS_BODY = [
  '# Repository Intelligence',
  'This project is governed by KSquare engineering methodology.',
  '- Pure explanations or trivial questions: answer directly without loading blueprints.',
  '- Code or feature changes: read `blueprints/status.md` first. For non-trivial changes, follow `ksquare/KSQUARE.md` (proportionality, surgical changes, pre-code Definition of Done, Stop-or-Ask boundaries, observable evidence over exit code 0, and anti-reward-hacking).',
  '- Commands (`KSquare: init`, `KSquare: audit`, `KSquare: iterate`, `KSquare: scan`, `KSquare: review`): invoke `ksquare/KSQUARE.md` (if `ksquare/` exists).',
].join('\n');

const AGENTS_BLOCK = `${START_MARKER}\n${AGENTS_BODY}\n${END_MARKER}\n`;

const GITIGNORE_COMMENT = '# KSquare Framework Engine (portable, project-agnostic)';
const GITIGNORE_LINE_PATTERN = /^\s*ksquare\/?\s*$/m;

/**
 * Compare two filesystem paths safely across platforms.
 * @param {string} a
 * @param {string} b
 * @returns {boolean}
 */
function isSamePath(a, b) {
  const resolvedA = path.resolve(a);
  const resolvedB = path.resolve(b);
  if (process.platform === 'win32') {
    return resolvedA.toLowerCase() === resolvedB.toLowerCase();
  }
  return resolvedA === resolvedB;
}

/**
 * Recursively copy regular files from `from` into `to`, skipping symbolic links.
 * @param {string} from
 * @param {string} to
 * @param {{ dryRun?: boolean }} [options]
 * @returns {{ copiedFiles: string[], skippedSymlinks: string[] }}
 */
function copyEngineFiles(from, to, options = {}) {
  const dryRun = Boolean(options.dryRun);

  if (!fs.existsSync(from) || !fs.lstatSync(from).isDirectory()) {
    throw new Error(`KSquare source engine directory not found: ${from}`);
  }

  const copiedFiles = [];
  const skippedSymlinks = [];

  function walk(srcDir, destDir, relPrefix) {
    const entries = fs.readdirSync(srcDir);
    if (!dryRun && !fs.existsSync(destDir)) {
      fs.mkdirSync(destDir, { recursive: true });
    }

    for (const entry of entries) {
      const srcPath = path.join(srcDir, entry);
      const destPath = path.join(destDir, entry);
      const relPath = relPrefix ? `${relPrefix}/${entry}` : entry;
      const stat = fs.lstatSync(srcPath);

      if (stat.isSymbolicLink()) {
        skippedSymlinks.push(relPath);
        continue;
      }

      if (stat.isDirectory()) {
        walk(srcPath, destPath, relPath);
      } else if (stat.isFile()) {
        if (!dryRun) {
          fs.copyFileSync(srcPath, destPath);
        }
        copiedFiles.push(relPath);
      }
    }
  }

  walk(from, to, '');

  if (copiedFiles.length === 0) {
    throw new Error(`KSquare source engine directory contains no files: ${from}`);
  }

  return { copiedFiles: copiedFiles.sort(), skippedSymlinks };
}

/**
 * Determine whether an existing AGENTS.md contains only a legacy KSquare/KNOT pointer.
 * @param {string} content
 * @returns {boolean}
 */
function isLegacyKsquareOnlyAgents(content) {
  const normalized = content.replace(/\r\n/g, '\n').trim();
  const lines = normalized.split('\n').filter(line => line.trim().length > 0);
  if (lines.length === 0 || lines.length > 12) {
    return false;
  }
  const startsWithPointerHeading = lines[0].trim() === '# Repository Intelligence';
  const mentionsFramework = normalized.includes('KSquare') || normalized.includes('KNOT');
  const otherHeadings = lines.slice(1).some(line => /^#{1,6}\s/.test(line.trim()));
  return startsWithPointerHeading && mentionsFramework && !otherHeadings;
}

/**
 * Create or non-destructively update target AGENTS.md using bounded markers.
 * @param {string} targetDir
 * @param {{ dryRun?: boolean }} [options]
 * @returns {{ action: 'created' | 'updated-block' | 'migrated-legacy' | 'appended' | 'unchanged', path: string }}
 */
function syncAgentsPointer(targetDir, options = {}) {
  const dryRun = Boolean(options.dryRun);
  const agentsPath = path.join(targetDir, 'AGENTS.md');

  if (!fs.existsSync(agentsPath)) {
    if (!dryRun) {
      fs.writeFileSync(agentsPath, AGENTS_BLOCK, 'utf8');
    }
    return { action: 'created', path: agentsPath };
  }

  const rawExisting = fs.readFileSync(agentsPath, 'utf8');
  const existing = rawExisting.replace(/\r\n/g, '\n');
  const startIdx = existing.indexOf(START_MARKER);
  const endIdx = existing.indexOf(END_MARKER);

  if (startIdx !== -1 && endIdx !== -1 && startIdx < endIdx) {
    const before = existing.slice(0, startIdx);
    const after = existing.slice(endIdx + END_MARKER.length).replace(/^\n/, '');
    const updated = `${before}${AGENTS_BLOCK}${after}`;
    if (updated === existing) {
      return { action: 'unchanged', path: agentsPath };
    }
    if (!dryRun) {
      fs.writeFileSync(agentsPath, updated, 'utf8');
    }
    return { action: 'updated-block', path: agentsPath };
  }

  if (isLegacyKsquareOnlyAgents(existing)) {
    if (!dryRun) {
      fs.writeFileSync(agentsPath, AGENTS_BLOCK, 'utf8');
    }
    return { action: 'migrated-legacy', path: agentsPath };
  }

  const separator = existing.length === 0 ? '' : existing.endsWith('\n\n') ? '' : existing.endsWith('\n') ? '\n' : '\n\n';
  const appended = `${existing}${separator}${AGENTS_BLOCK}`;
  if (!dryRun) {
    fs.writeFileSync(agentsPath, appended, 'utf8');
  }
  return { action: 'appended', path: agentsPath };
}

/**
 * Ensure a line-anchored `ksquare/` rule exists in target `.gitignore`.
 * @param {string} targetDir
 * @param {{ dryRun?: boolean }} [options]
 * @returns {{ action: 'created' | 'updated' | 'unchanged', path: string }}
 */
function ensureGitignoreEntry(targetDir, options = {}) {
  const dryRun = Boolean(options.dryRun);
  const gitignorePath = path.join(targetDir, '.gitignore');
  const entry = `${GITIGNORE_COMMENT}\nksquare/\n`;

  if (!fs.existsSync(gitignorePath)) {
    if (!dryRun) {
      fs.writeFileSync(gitignorePath, entry, 'utf8');
    }
    return { action: 'created', path: gitignorePath };
  }

  const rawExisting = fs.readFileSync(gitignorePath, 'utf8');
  const existing = rawExisting.replace(/\r\n/g, '\n');

  if (GITIGNORE_LINE_PATTERN.test(existing)) {
    return { action: 'unchanged', path: gitignorePath };
  }

  const separator = existing.length === 0 ? '' : existing.endsWith('\n\n') ? '' : existing.endsWith('\n') ? '\n' : '\n\n';
  const updated = `${existing}${separator}${entry}`;
  if (!dryRun) {
    fs.writeFileSync(gitignorePath, updated, 'utf8');
  }
  return { action: 'updated', path: gitignorePath };
}

/**
 * Install or upgrade KSquare inside a target project directory.
 * @param {{ sourceDir: string, targetDir: string, dryRun?: boolean }} options
 */
function installKsquare(options) {
  if (!options || !options.sourceDir || !options.targetDir) {
    throw new Error('Both sourceDir and targetDir are required.');
  }

  const sourceDir = path.resolve(options.sourceDir);
  const targetDir = path.resolve(options.targetDir);
  const dryRun = Boolean(options.dryRun);

  if (isSamePath(sourceDir, targetDir)) {
    throw new Error(
      'Refusing to install KSquare into its own source repository (targetDir matches sourceDir). Run from a target project directory or pass --target <dir>.'
    );
  }

  if (!fs.existsSync(targetDir) || !fs.lstatSync(targetDir).isDirectory()) {
    throw new Error(`Target directory does not exist or is not a directory: ${targetDir}`);
  }

  const ksquareSource = path.join(sourceDir, 'ksquare');
  const ksquareDest = path.join(targetDir, 'ksquare');

  const { copiedFiles, skippedSymlinks } = copyEngineFiles(ksquareSource, ksquareDest, { dryRun });
  const agents = syncAgentsPointer(targetDir, { dryRun });
  const gitignore = ensureGitignoreEntry(targetDir, { dryRun });

  return {
    sourceDir,
    targetDir,
    dryRun,
    copiedFiles,
    skippedSymlinks,
    agentsAction: agents.action,
    gitignoreAction: gitignore.action,
  };
}

/**
 * Parse CLI flags for bin/ksquare.js.
 * @param {string[]} argv
 * @returns {{ help: boolean, version: boolean, dryRun: boolean, targetDir: string | null }}
 */
function parseCliArgs(argv) {
  const result = {
    help: false,
    version: false,
    dryRun: false,
    targetDir: null,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') {
      result.help = true;
    } else if (arg === '-v' || arg === '--version') {
      result.version = true;
    } else if (arg === '--dry-run') {
      result.dryRun = true;
    } else if (arg === '--target' || arg === '-t') {
      const next = argv[i + 1];
      if (!next || next.startsWith('-')) {
        throw new Error(`Flag ${arg} requires a directory path.`);
      }
      result.targetDir = next;
      i += 1;
    } else if (arg.startsWith('--target=')) {
      const value = arg.slice('--target='.length);
      if (!value) {
        throw new Error('Flag --target= requires a directory path.');
      }
      result.targetDir = value;
    } else {
      throw new Error(`Unknown argument: ${arg}. Run with --help for usage.`);
    }
  }

  return result;
}

module.exports = {
  START_MARKER,
  END_MARKER,
  AGENTS_BODY,
  AGENTS_BLOCK,
  isSamePath,
  copyEngineFiles,
  isLegacyKsquareOnlyAgents,
  syncAgentsPointer,
  ensureGitignoreEntry,
  installKsquare,
  parseCliArgs,
};
