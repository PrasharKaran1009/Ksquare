#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Target directory is where the user ran the command from
const targetDir = process.cwd();
// Source directory is where this package lives
const sourceDir = path.resolve(__dirname, '..');

console.log('\n🔲 Initializing KSquare Framework in:', targetDir);

// 1. Copy the ksquare/ directory
function copyFolderSync(from, to) {
  if (!fs.existsSync(to)) {
    fs.mkdirSync(to, { recursive: true });
  }
  fs.readdirSync(from).forEach(element => {
    const fromPath = path.join(from, element);
    const toPath = path.join(to, element);
    if (fs.lstatSync(fromPath).isDirectory()) {
      copyFolderSync(fromPath, toPath);
    } else {
      fs.copyFileSync(fromPath, toPath);
    }
  });
}

try {
  const ksquareSource = path.join(sourceDir, 'ksquare');
  const ksquareDest = path.join(targetDir, 'ksquare');

  if (fs.existsSync(ksquareSource)) {
    copyFolderSync(ksquareSource, ksquareDest);
    console.log('  ✔ Created ksquare/ directory with latest engine & templates');
  }

  // 2. Create or verify AGENTS.md in project root
  const agentsDest = path.join(targetDir, 'AGENTS.md');
  const agentsContent = `# Repository Intelligence
This project is governed by KSquare engineering methodology.
- Pure explanations or trivial questions: answer directly without loading blueprints.
- Code or feature changes: read \`blueprints/status.md\` first. For non-trivial changes, follow \`ksquare/KSQUARE.md\` (proportionality, pre-code Definition of Done, Stop-or-Ask boundaries, observable evidence over exit code 0, and anti-reward-hacking).
- Commands (\`KSquare: init\`, \`KSquare: scan\`, \`KSquare: review\`): invoke \`ksquare/KSQUARE.md\` (if \`ksquare/\` exists).
`;

  if (!fs.existsSync(agentsDest)) {
    fs.writeFileSync(agentsDest, agentsContent, 'utf8');
    console.log('  ✔ Created AGENTS.md root pointer');
  } else {
    const existing = fs.readFileSync(agentsDest, 'utf8');
    if (!existing.includes('KSquare') && !existing.includes('KNOT')) {
      fs.appendFileSync(agentsDest, '\n' + agentsContent, 'utf8');
      console.log('  ✔ Appended KSquare pointer to existing AGENTS.md');
    } else {
      fs.writeFileSync(agentsDest, agentsContent, 'utf8');
      console.log('  ✔ Updated AGENTS.md for KSquare');
    }
  }

  // 3. Ensure ksquare/ is in .gitignore
  const gitignorePath = path.join(targetDir, '.gitignore');
  const ignoreEntry = '\n# KSquare Framework Engine (portable, project-agnostic)\nksquare/\n';

  if (fs.existsSync(gitignorePath)) {
    const currentIgnore = fs.readFileSync(gitignorePath, 'utf8');
    if (!currentIgnore.includes('ksquare/')) {
      fs.appendFileSync(gitignorePath, ignoreEntry, 'utf8');
      console.log('  ✔ Added ksquare/ to .gitignore');
    }
  } else {
    fs.writeFileSync(gitignorePath, ignoreEntry.trim() + '\n', 'utf8');
    console.log('  ✔ Created .gitignore with ksquare/');
  }

  console.log('\n🚀 KSquare is ready! Tell your AI coding agent: "KSquare: init"\n');
} catch (err) {
  console.error('\n❌ Failed to setup KSquare:', err.message);
  process.exit(1);
}
