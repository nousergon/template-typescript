import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

test('the started program logs every line as JSON with one run id, and exits 0', () => {
  const program = fileURLToPath(new URL('../src/main.ts', import.meta.url));
  const { status, stdout } = spawnSync(process.execPath, [program, 'one'], { encoding: 'utf8' });
  const lines = stdout
    .trim()
    .split('\n')
    .map((line) => JSON.parse(line) as { event: string; run: string; args?: number });
  assert.equal(status, 0);
  assert.deepEqual(
    lines.map(({ event }) => event),
    ['hello', 'done'],
  );
  assert.equal(lines[0]?.args, 1);
  assert.match(lines[0]?.run ?? '', /^[0-9a-f-]{36}$/);
  assert.equal(new Set(lines.map(({ run }) => run)).size, 1);
});
