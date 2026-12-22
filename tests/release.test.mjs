import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const check = fileURLToPath(new URL('../check-release.mjs', import.meta.url));
const reviewed = '<!doctype html><html lang="ms" data-publication="reviewed"></html>';

test('Penerbitan memerlukan kelulusan setiap halaman termasuk halaman bersarang', t => {
  const cwd = mkdtempSync(join(tmpdir(), 'kitasihat-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const run = () => spawnSync(process.execPath, [check], { cwd, encoding: 'utf8' });
  mkdirSync(join(cwd, 'dist', 'kisah'), { recursive: true });
  assert.equal(run().status, 1);
  writeFileSync(join(cwd, 'dist', 'index.html'), reviewed);
  const story = join(cwd, 'dist', 'kisah', 'index.html');
  for (const html of [reviewed.replace('reviewed', 'draft'), '<!doctype html><html></html>', '']) {
    writeFileSync(story, html);
    const result = run();
    assert.equal(result.status, 1);
    assert.match(result.stderr, /kisah/);
  }
  writeFileSync(story, reviewed);
  assert.equal(run().status, 0);
});

test('Binaan pratonton dengan draf tidak boleh diterbitkan', () => {
  const result = spawnSync(process.execPath, [check], { encoding: 'utf8' });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Penerbitan disekat/);
  assert.match(result.stderr, /kenali-zakar-sendiri/);
  assert.match(result.stderr, /kehamilan/);
});
