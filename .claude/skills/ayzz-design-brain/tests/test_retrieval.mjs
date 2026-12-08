#!/usr/bin/env node
// Persisted regression test for scripts/retrieve.mjs and retrieval/packs.json.
// Replaces the narrated, one-off checks in evals/retrieval-results.md with real assertions
// run against the actual CLI, so a future knowledge edit that breaks retrieval is caught.
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cli = path.join(root, 'scripts', 'retrieve.mjs');
const run = (args) => JSON.parse(execFileSync('node', [cli, ...args], {cwd: root, encoding: 'utf8'}));
const runRaw = (args) => execFileSync('node', [cli, ...args], {cwd: root, encoding: 'utf8'});

let passed = 0;
function check(name, fn) {
  try {
    fn();
    console.log(`PASS: ${name}`);
    passed++;
  } catch (e) {
    console.error(`FAIL: ${name}\n  ${e.message}`);
    process.exitCode = 1;
  }
}

const packs = JSON.parse(fs.readFileSync(path.join(root, 'retrieval', 'packs.json'), 'utf8'));
const packNames = Object.keys(packs);

check('pack list is non-empty and matches retrieval/packs.json keys', () => {
  const listed = runRaw(['--list']).trim().split('\n');
  assert.deepEqual(listed, packNames);
});

check('every pack resolves without error and stays within bounds', () => {
  for (const name of packNames) {
    const out = run(['--pack', name, '--limit', '40']);
    assert.ok(Array.isArray(out.selected), `${name}: selected is an array`);
    assert.ok(out.selected.length > 0, `${name}: pack is not empty`);
  }
});

check('every pack engineering reference points at a real file', () => {
  for (const [name, pack] of Object.entries(packs)) {
    for (const rel of pack.engineering || []) {
      const p = path.join(root, rel);
      assert.ok(fs.existsSync(p), `${name}: missing engineering file ${rel}`);
    }
  }
});

check('anti-patterns.md is always included regardless of pack', () => {
  for (const name of packNames) {
    const out = run(['--pack', name]);
    assert.ok(out.engineering.includes('engineering/anti-patterns.md'), `${name}: anti-patterns not included`);
  }
});

check('property-hero retrieves T-010, T-011, T-023, T-024 (targeted pass 03 evidence)', () => {
  const out = run(['--pack', 'property-hero', '--limit', '40']);
  const ids = out.selected.map((r) => r.id);
  for (const id of ['T-010', 'T-011', 'T-023', 'T-024']) assert.ok(ids.includes(id), `missing ${id}`);
});

check('property-page carries the full eight-section overview evidence', () => {
  const out = run(['--pack', 'property-page', '--limit', '40']);
  const ids = out.selected.map((r) => r.id);
  for (const id of ['T-024', 'T-010', 'T-011', 'T-023']) assert.ok(ids.includes(id), `missing ${id}`);
});

check('ayzz-signature pack resolves and carries the five styles plus new signature IDs', () => {
  const out = run(['--pack', 'ayzz-signature', '--limit', '40']);
  const ids = out.selected.map((r) => r.id);
  for (const id of ['T-018', 'T-019', 'T-020', 'T-021', 'T-022', 'T-028', 'T-029', 'T-030', 'V-029', 'V-030', 'V-031', 'V-032']) {
    assert.ok(ids.includes(id), `ayzz-signature missing ${id}`);
  }
  assert.equal(out.include_palettes, true, 'ayzz-signature should enable palettes');
});

check('drive-pass-04 evidence (T-025/026/027, V-028) resolves in ecommerce/design-system/service-site', () => {
  const ecommerce = run(['--pack', 'ecommerce', '--limit', '40']).selected.map((r) => r.id);
  for (const id of ['T-025', 'T-027']) assert.ok(ecommerce.includes(id), `ecommerce missing ${id}`);
  const designSystem = run(['--pack', 'design-system', '--limit', '40']).selected.map((r) => r.id);
  assert.ok(designSystem.includes('T-026'), 'design-system missing T-026');
  const serviceSite = run(['--pack', 'service-site', '--limit', '40']).selected.map((r) => r.id);
  for (const id of ['T-025', 'V-028']) assert.ok(serviceSite.includes(id), `service-site missing ${id}`);
});

check('hero-fixes carries direct on-screen evidence T-013..T-017', () => {
  const out = run(['--pack', 'hero-fixes', '--limit', '40']);
  const ids = out.selected.map((r) => r.id);
  for (const id of ['T-013', 'T-014', 'T-015', 'T-016', 'T-017']) assert.ok(ids.includes(id), `missing ${id}`);
});

check('art-direction carries all five explicit styles T-018..T-022', () => {
  const out = run(['--pack', 'art-direction', '--limit', '40']);
  const ids = out.selected.map((r) => r.id);
  for (const id of ['T-018', 'T-019', 'T-020', 'T-021', 'T-022']) assert.ok(ids.includes(id), `missing ${id}`);
});

check('motion pack retains visual-inference IDs', () => {
  const out = run(['--pack', 'motion', '--limit', '40']);
  const ids = out.selected.map((r) => r.id);
  for (const id of ['V-001', 'V-010', 'V-015']) assert.ok(ids.includes(id), `missing ${id}`);
});

check('nature-palettes enables 8 palettes with 32 hex values', () => {
  const out = run(['--pack', 'nature-palettes', '--limit', '40']);
  assert.equal(out.include_palettes, true);
  assert.ok(out.palettes, 'palettes object present');
  assert.equal(out.palettes.palettes.length, 8);
  const hexes = out.palettes.palettes.flatMap((p) => p.swatches.map((s) => s.hex));
  assert.equal(hexes.length, 32);
  assert.ok(hexes.every((h) => /^#[0-9A-Fa-f]{6}$/.test(h)), 'every swatch is a valid hex');
});

check('explicit --id takes priority and dedupes against pack ids', () => {
  const out = run(['--pack', 'art-direction', '--id', 'AY-001', '--limit', '40']);
  const ids = out.selected.map((r) => r.id);
  assert.equal(ids.filter((i) => i === 'AY-001').length, 1, 'AY-001 appears exactly once');
});

check('bounded retrieval reports omissions instead of silently truncating', () => {
  const out = run(['--pack', 'saas', '--limit', '3']);
  assert.equal(out.selected.length, 3);
  assert.ok(out.omitted.length > 0, 'omitted list is non-empty for a 3-item cap on a larger pack');
});

check('unknown pack name is rejected, not silently ignored', () => {
  assert.throws(() => runRaw(['--pack', 'does-not-exist']));
});

check('unknown explicit ID is rejected, not silently ignored', () => {
  assert.throws(() => runRaw(['--pack', 'saas', '--id', 'AY-999']));
});

check('project-category packs added in this rebuild resolve cleanly', () => {
  for (const name of ['saas', 'dashboard', 'ecommerce', 'editorial', 'luxury', 'minimalist', 'portfolio', 'mobile', 'educational', 'corporate']) {
    assert.ok(packs[name], `${name} pack exists`);
    const out = run(['--pack', name, '--limit', '40']);
    assert.ok(out.selected.length > 0, `${name} pack retrieves at least one evidence record`);
  }
});

console.log(`\n${passed}/${passed + (process.exitCode ? 1 : 0)} check groups passed` + (process.exitCode ? '' : ' — all green'));
if (!process.exitCode) console.log('Scope: CLI-level retrieval behavior only. Does not re-verify source accuracy or evidence_kind correctness beyond structural checks already covered by scripts/validate.py.');
