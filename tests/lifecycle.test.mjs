import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Script } from 'node:vm';
import { loadEngine } from '../scripts/bundle.mjs';
function harness(t) {
  const dir = mkdtempSync(join(tmpdir(), 'mp-stage-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const run = (op, expect = 0) => {
    const child = spawnSync(process.execPath, ['scripts/manage.mjs', op, '--home', dir], {
      encoding: 'utf8',
    });
    assert.equal(child.status, expect, child.stderr);
  };
  return { dir, run, dest: join(dir, '.modelpass', 'modelpass-codex') };
}
test('versioned install, update, exact rollback and archive', (t) => {
  const { run, dest } = harness(t);
  run('install');
  run('install', 1);
  const local = join(dest, 'local.txt');
  writeFileSync(local, 'custom');
  run('update');
  assert(!existsSync(local));
  run('undo');
  assert.equal(readFileSync(local, 'utf8'), 'custom');
  run('remove');
  assert(!existsSync(dest));
});
test('the fixed bundle compiles and includes only generated working marks', () => {
  const { runtime, early } = loadEngine();
  new Script(runtime);
  assert(!runtime.includes('data:image/webp'));
  assert(runtime.includes('modelPassFrames'));
  if (early) new Script(early);
});
