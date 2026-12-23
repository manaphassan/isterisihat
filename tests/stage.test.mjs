import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../stage.mjs', import.meta.url));

test('Pratonton terpencil mengekalkan draf, menyekat pengindeksan dan menolak fail luar jangka', t => {
  const cwd = mkdtempSync(join(tmpdir(), 'kitasihat-stage-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const run = () => spawnSync(process.execPath, [script], { cwd, encoding: 'utf8' });
  const source = join(cwd, 'dist');
  mkdirSync(join(source, '_astro'), { recursive: true });
  const html = '<html data-publication="draft"><head><meta name="robots" content="index"></head></html>';
  writeFileSync(join(source, 'index.html'), html);
  writeFileSync(join(source, '_astro', 'test.css'), 'body{}');
  const result = run();
  assert.equal(result.status, 0, result.stderr);
  const snapshot = result.stdout.trim().split('\n').at(-1);
  assert.match(readFileSync(join(snapshot, 'index.html'), 'utf8'), /data-publication="draft".*noindex, nofollow, noarchive/);
  assert.equal(readFileSync(join(snapshot, '_astro', 'test.css'), 'utf8'), 'body{}');
  assert.equal(readFileSync(join(source, 'index.html'), 'utf8'), html);
  writeFileSync(join(source, '.env'), 'private');
  assert.notEqual(run().status, 0);
  assert.equal(readdirSync(join(cwd, '.staging')).length, 1);
});
