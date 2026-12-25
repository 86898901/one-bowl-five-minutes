const assert = require('node:assert/strict');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const test = require('node:test');

test('entry is one nonempty line of at most 180 characters with a final newline', async (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'one-bowl-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const output = join(dir, 'output');
  const previous = process.env.OUTPUT_DIR;
  t.after(() => {
    if (previous === undefined) delete process.env.OUTPUT_DIR;
    else process.env.OUTPUT_DIR = previous;
  });
  process.env.OUTPUT_DIR = output;
  await import("../main.ts");

  const text = readFileSync(join(output, 'entry.txt'), 'utf8');
  assert.ok(text.endsWith('\n'), 'missing final newline');
  const line = text.slice(0, -1);
  assert.doesNotMatch(line, /[\r\n\u2028\u2029]/);
  assert.ok(line.trim().length > 0, 'empty recipe');
  assert.ok([...line].length <= 180, 'recipe exceeds 180 characters');
});
