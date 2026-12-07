#!/usr/bin/env node
'use strict';

const path = require('path');
const pkg = require('../package.json');
const { installKsquare, parseCliArgs } = require('../lib/installer');

const HELP_TEXT = `
KSquare v${pkg.version} — Portable AI Engineering Intelligence Framework

Usage:
  ksquare [options]

Options:
  -t, --target <dir>   Target project directory (defaults to current working directory)
      --dry-run        Preview actions without writing any files
  -v, --version        Print version number
  -h, --help           Show this help message
`.trim();

function main(argv) {
  const args = parseCliArgs(argv);

  if (args.help) {
    console.log(HELP_TEXT);
    return 0;
  }

  if (args.version) {
    console.log(pkg.version);
    return 0;
  }

  const sourceDir = path.resolve(__dirname, '..');
  const targetDir = args.targetDir ? path.resolve(args.targetDir) : process.cwd();

  const prefix = args.dryRun ? '[dry-run] ' : '';
  console.log(`\n${prefix}Initializing KSquare v${pkg.version} in: ${targetDir}`);

  const result = installKsquare({ sourceDir, targetDir, dryRun: args.dryRun });

  console.log(`  ✔ ${prefix}Copied ${result.copiedFiles.length} engine files into ksquare/`);
  if (result.skippedSymlinks.length > 0) {
    console.log(`  ! ${prefix}Skipped ${result.skippedSymlinks.length} symlink(s) in source`);
  }

  const agentsMessages = {
    created: 'Created AGENTS.md root pointer',
    'updated-block': 'Updated KSquare block in AGENTS.md (preserved custom content)',
    'migrated-legacy': 'Migrated legacy AGENTS.md to bounded KSquare markers',
    appended: 'Appended KSquare block to existing AGENTS.md',
    unchanged: 'AGENTS.md already up to date',
  };
  console.log(`  ✔ ${prefix}${agentsMessages[result.agentsAction]}`);

  const gitignoreMessages = {
    created: 'Created .gitignore with ksquare/',
    updated: 'Added ksquare/ to .gitignore',
    unchanged: '.gitignore already ignores ksquare/',
  };
  console.log(`  ✔ ${prefix}${gitignoreMessages[result.gitignoreAction]}`);

  if (args.dryRun) {
    console.log('\nDry run complete. No files were modified.\n');
  } else {
    console.log('\nKSquare is ready! Tell your AI coding agent: "KSquare: init"\n');
  }

  return 0;
}

if (require.main === module) {
  try {
    const code = main(process.argv.slice(2));
    process.exit(code);
  } catch (err) {
    console.error(`\nFailed to setup KSquare: ${err.message}`);
    process.exit(1);
  }
}

module.exports = { main, HELP_TEXT };
