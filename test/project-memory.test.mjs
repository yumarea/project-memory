import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const MEMORY_COLLECTIONS = ['modules', 'pages', 'apis', 'methods', 'dataSources', 'callSites', 'sources', 'tests', 'gaps'];
const MEMORY_SECTIONS = [
  'Module Summary',
  'Capability Map',
  'API Surface Summary',
  'Core Business Logic',
  'Data Sources',
  'Related Modules',
  'Owning Code Paths',
  'Verification Notes',
];

function resolveRelativeLinks(markdown, baseFile) {
  const links = [...markdown.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)].map((m) => m[1]);
  for (const target of links) {
    if (/^(?:https?:|mailto:|#)/i.test(target)) continue;
    const resolved = path.resolve(path.dirname(baseFile), target.split('#')[0]);
    assert.ok(fs.existsSync(resolved), `broken link ${target} in ${path.relative(ROOT, baseFile)}`);
  }
}

test('package manifest ships every allowlisted file', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  assert.equal(pkg.name, 'aicg-project-memory');
  assert.equal(pkg.license, 'Apache-2.0');
  for (const relative of pkg.files) {
    assert.ok(fs.existsSync(path.join(ROOT, relative)), `missing file: ${relative}`);
  }
});

test('SKILL.md and README.md frontmatter, boundary, and links are valid', () => {
  const skillPath = path.join(ROOT, 'SKILL.md');
  const readmePath = path.join(ROOT, 'README.md');
  const skill = fs.readFileSync(skillPath, 'utf8');
  const readme = fs.readFileSync(readmePath, 'utf8');
  assert.match(skill, /^---\r?\n[\s\S]*?^name:\s*project-memory\s*$[\s\S]*?\r?\n---/m);
  assert.match(skill, /second-brain/);
  resolveRelativeLinks(skill, skillPath);
  resolveRelativeLinks(readme, readmePath);
});

test('memory index and 8-section module template satisfy schema invariants', () => {
  const index = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/memory-index.json'), 'utf8'));
  const template = fs.readFileSync(path.join(ROOT, 'assets/module-memory-template.md'), 'utf8');
  assert.equal(index.schemaVersion, 1);
  for (const key of MEMORY_COLLECTIONS) {
    assert.ok(Array.isArray(index[key]), `missing array collection ${key}`);
  }
  for (const section of MEMORY_SECTIONS) {
    assert.ok(template.includes(`## ${section}`), `missing section ${section}`);
  }
});

test('no personal home paths or private emails appear in shipped files', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  for (const relative of pkg.files) {
    const content = fs.readFileSync(path.join(ROOT, relative), 'utf8');
    assert.doesNotMatch(content, /\/Users\/|C:\\Users\\|@gmail\.com|@yahoo\.com/i, relative);
  }
});
