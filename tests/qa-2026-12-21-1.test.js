const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { globSync } = require('node:fs');

test('every page has a unique, non-empty title', () => {
  const files = globSync('_site/**/*.html');
  const titles = new Set();
  files.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');
    const match = content.match(/<title>(.*?)<\/title>/i);
    assert.ok(match && match[1].trim().length > 0, `Missing or empty title in ${file}`);
    const title = match[1].trim();
    assert.ok(!titles.has(title), `Duplicate title found: ${title} in ${file}`);
    titles.add(title);
  });
});