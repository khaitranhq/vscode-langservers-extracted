const fs = require('node:fs');
const path = require('node:path');
const esbuild = require('esbuild');

const root = path.resolve(__dirname, '..');
const bin = path.join(root, 'bin');
const dist = path.join(root, 'dist');
const entries = {};

for (const name of fs.readdirSync(bin)) {
  const source = fs.readFileSync(path.join(bin, name), 'utf8');
  const match = source.match(/['"]\/\.\.\/lib\/([^'"]+)['"]/);
  if (!match) {
    throw new Error(`Cannot find the lib entry point in bin/${name}`);
  }
  const entry = path.join(root, 'lib', match[1]);
  if (!fs.existsSync(entry)) {
    console.error(`Missing lib/${match[1]}; build the language servers first (pnpm run update).`);
    process.exit(1);
  }
  entries[name] = entry;
}

esbuild.buildSync({
  entryPoints: entries,
  outdir: dist,
  bundle: true,
  platform: 'node',
  format: 'cjs',
  target: 'node18',
  banner: { js: '#!/usr/bin/env node' },
  logLevel: 'info',
});

for (const name of Object.keys(entries)) {
  fs.chmodSync(path.join(dist, name), 0o755);
}
