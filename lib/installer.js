'use strict';

const fs = require('fs');
const path = require('path');
const pkg = require('../package.json');

const START_MARKER = '<!-- KSQUARE:START -->';
const END_MARKER = '<!-- KSQUARE:END -->';
const VERSION_FILENAME = '.ksquare-version';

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
 * Inspect whether KSquare and/or blueprints already exist in targetDir.
 * @param {string} targetDir
 * @returns {{ installed: boolean, previousVersion: string | null, hasBlueprints: boolean }}
 */
function detectExistingInstallation(targetDir) {
  const ksquareDest = path.join(targetDir, 'ksquare');
  const blueprintsDir = path.join(targetDir, 'blueprints');
  const installed = fs.existsSync(ksquareDest) && fs.lstatSync(ksquareDest).isDirectory();
  const hasBlueprints = fs.existsSync(blueprintsDir) && fs.lstatSync(blueprintsDir).isDirectory();

  if (!installed) {
    return { installed: false, previousVersion: null, hasBlueprints };
  }

  const versionFile = path.join(ksquareDest, VERSION_FILENAME);
  if (fs.existsSync(versionFile) && fs.lstatSync(versionFile).isFile()) {
    const recorded = fs.readFileSync(versionFile, 'utf8').trim();
    return { installed: true, previousVersion: recorded || 'legacy', hasBlueprints };
  }

  return { installed: true, previousVersion: 'legacy', hasBlueprints };
}

/**
 * Remove stale files inside `destDir` (`ksquare/`) that are no longer part of the source engine.
 * Never removes the version stamp or anything outside `destDir`.
 * @param {string} destDir
 * @param {Set<string>} validRelPaths
 * @param {{ dryRun?: boolean }} [options]
 * @returns {string[]}
 */
function pruneStaleEngineFiles(destDir, validRelPaths, options = {}) {
  const dryRun = Boolean(options.dryRun);
  if (!fs.existsSync(destDir) || !fs.lstatSync(destDir).isDirectory()) {
    return [];
  }

  const removedFiles = [];

  function walk(dir, relPrefix) {
    const entries = fs.readdirSync(dir);
    for (const entry of entries) {
      const fullPath = path.join(dir, entry);
      const relPath = relPrefix ? `${relPrefix}/${entry}` : entry;
      const stat = fs.lstatSync(fullPath);

      if (stat.isSymbolicLink()) {
        continue;
      }

      if (stat.isDirectory()) {
        walk(fullPath, relPath);
        if (!dryRun && fs.readdirSync(fullPath).length === 0) {
          fs.rmdirSync(fullPath);
        }
      } else if (stat.isFile()) {
        if (relPath === VERSION_FILENAME || validRelPaths.has(relPath)) {
          continue;
        }
        if (!dryRun) {
          fs.unlinkSync(fullPath);
        }
        removedFiles.push(relPath);
      }
    }
  }

  walk(destDir, '');
  return removedFiles.sort();
}

/**
 * Recursively copy regular files from `from` into `to`, skipping symbolic links.
 * @param {string} from
 * @param {string} to
 * @param {{ dryRun?: boolean, prune?: boolean }} [options]
 * @returns {{ copiedFiles: string[], removedFiles: string[], skippedSymlinks: string[] }}
 */
function copyEngineFiles(from, to, options = {}) {
  const dryRun = Boolean(options.dryRun);
  const prune = Boolean(options.prune);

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

  const removedFiles = prune
    ? pruneStaleEngineFiles(to, new Set(copiedFiles), { dryRun })
    : [];

  return { copiedFiles: copiedFiles.sort(), removedFiles, skippedSymlinks };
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
 * Always preserves existing `blueprints/` untouched.
 * @param {{ sourceDir: string, targetDir: string, dryRun?: boolean, update?: boolean, version?: string }} options
 */
function installKsquare(options) {
  if (!options || !options.sourceDir || !options.targetDir) {
    throw new Error('Both sourceDir and targetDir are required.');
  }

  const sourceDir = path.resolve(options.sourceDir);
  const targetDir = path.resolve(options.targetDir);
  const dryRun = Boolean(options.dryRun);
  const targetVersion = options.version || pkg.version;

  if (isSamePath(sourceDir, targetDir)) {
    throw new Error(
      'Refusing to install KSquare into its own source repository (targetDir matches sourceDir). Run from a target project directory or pass --target <dir>.'
    );
  }

  if (!fs.existsSync(targetDir) || !fs.lstatSync(targetDir).isDirectory()) {
    throw new Error(`Target directory does not exist or is not a directory: ${targetDir}`);
  }

  const existing = detectExistingInstallation(targetDir);
  const isUpdate = Boolean(options.update || existing.installed);

  const ksquareSource = path.join(sourceDir, 'ksquare');
  const ksquareDest = path.join(targetDir, 'ksquare');

  const { copiedFiles, removedFiles, skippedSymlinks } = copyEngineFiles(ksquareSource, ksquareDest, {
    dryRun,
    prune: isUpdate,
  });

  if (!dryRun) {
    fs.writeFileSync(path.join(ksquareDest, VERSION_FILENAME), `${targetVersion}\n`, 'utf8');
  }

  const agents = syncAgentsPointer(targetDir, { dryRun });
  const gitignore = ensureGitignoreEntry(targetDir, { dryRun });

  return {
    mode: isUpdate ? 'update' : 'install',
    previousVersion: existing.previousVersion,
    targetVersion,
    sourceDir,
    targetDir,
    dryRun,
    copiedFiles,
    removedFiles,
    skippedSymlinks,
    agentsAction: agents.action,
    gitignoreAction: gitignore.action,
    preservedBlueprints: existing.hasBlueprints,
  };
}

/**
 * Parse CLI flags and subcommands for bin/ksquare.js.
 * @param {string[]} argv
 * @returns {{ help: boolean, version: boolean, dryRun: boolean, update: boolean, targetDir: string | null }}
 */
function parseCliArgs(argv) {
  const result = {
    help: false,
    version: false,
    dryRun: false,
    update: false,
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
    } else if (arg === 'update' || arg === '--update' || arg === '-u') {
      result.update = true;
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
  VERSION_FILENAME,
  AGENTS_BODY,
  AGENTS_BLOCK,
  isSamePath,
  detectExistingInstallation,
  pruneStaleEngineFiles,
  copyEngineFiles,
  isLegacyKsquareOnlyAgents,
  syncAgentsPointer,
  ensureGitignoreEntry,
  installKsquare,
  parseCliArgs,
};
