const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, writeFileSync, mkdirSync, rmSync, readFileSync, copyFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');
const test = require('node:test');

test('depcheck passes manifest dependency names as arguments, not shell commands', () => {
  const temp = mkdtempSync(path.join(tmpdir(), 'depcheck-'));
  const fixture = path.join(temp, 'tmp/vscode/extensions/css-language-features/server');
  const manifest = path.join(fixture, 'package.json');
  const marker = path.join(temp, 'injected');
  const name = `safe;touch ${marker}`;

  try {
    mkdirSync(path.join(temp, 'script'));
    copyFileSync(path.resolve(__dirname, '../script/depcheck.js'), path.join(temp, 'script/depcheck.js'));
    mkdirSync(fixture, { recursive: true });
    writeFileSync(manifest, JSON.stringify({ dependencies: { [name]: '^1.2.3' } }));
    writeFileSync(path.join(temp, 'npm'), '#!/bin/sh\nprintf "%s\\n" "$@" > "$DEPCHECK_ARGS"\n', { mode: 0o755 });
    execFileSync(process.execPath, [path.join(temp, 'script/depcheck.js')], {
      cwd: path.resolve(__dirname, '..'),
      env: { ...process.env, PATH: `${temp}:${process.env.PATH}`, NODE_PATH: path.resolve(__dirname, '../node_modules'), DEPCHECK_ARGS: path.join(temp, 'args') },
    });
    assert.deepEqual(readFileSync(path.join(temp, 'args'), 'utf8').trim().split('\n'), ['i', '-S', `${name}@>=1.2.3`]);
    assert.throws(() => readFileSync(marker));
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
});
