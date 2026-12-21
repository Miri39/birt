const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const { globSync } = require('node:fs');

test('heading levels do not skip', () => {
  const files = globSync('_site/**/*.html');
  files.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');
    const headings = [...content.matchAll(/<h([1-6])/gi)].map(m => parseInt(m[1]));
    let currentLevel = 0;
    headings.forEach(level => {
      assert.ok(level <= currentLevel + 1, `Heading level skip detected in ${file}: h${level} follows h${currentLevel}`);
      currentLevel = level;
    });
  });
});