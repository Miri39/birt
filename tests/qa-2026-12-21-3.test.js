const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { globSync } = require('node:fs');

test('all referenced assets exist', () => {
  const files = globSync('_site/**/*.html');
  files.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');
    const refs = [...content.matchAll(/(?:href|src)="(\/birt\/assets\/.*?)"/g)].map(m => m[1]);
    refs.forEach(ref => {
      const relativePath = ref.replace('/birt/', '');
      const fullPath = path.join('_site', relativePath);
      assert.ok(fs.existsSync(fullPath), `Missing asset: ${ref} referenced in ${file}`);
    });
  });
});