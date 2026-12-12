import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { loadChangelogs } from './changelog-data.mjs';
import { checkTerms, localize } from './changelog-i18n.mjs';
import { fileURLToPath } from 'node:url';

const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8');
const json = async path => JSON.parse(await read(path));
const sources = await loadChangelogs(
  fileURLToPath(new URL('../content/changelogs', import.meta.url)),
  await json('content/changelogs/published.json')
);

// Check the data actually shipped, without running any generated JavaScript.
async function readAssignment(file, prefix) {
  const lines = (await read('dist/assets/' + file)).split(/\r?\n/);
  const matches = lines.filter(line => line.startsWith(prefix));
  assert.equal(matches.length, 1, file + ' missing or duplicate assignment');
  return JSON.parse(matches[0].slice(prefix.length).replace(/;$/, ''));
}
assert.deepEqual(await readAssignment('changelogs.js', 'window.DOCHI_CHANGELOGS = '), JSON.parse(JSON.stringify(sources)));
const keys = new Set();
for (const { html } of sources) localize(html, key => { keys.add(key); });
const locales = Object.keys((await json('site.config.json')).locales).filter(l => l !== 'en');
for (const locale of locales) {
  const dict = await json('content/changelog-translations/' + locale + '.json');
  for (const key of keys) {
    assert.ok(Object.hasOwn(dict, key) && dict[key].trim(), locale + ' missing ' + key);
    checkTerms(locale, key, dict[key]);
  }
  const extra = Object.keys(dict).filter(key => !keys.has(key));
  if (extra.length) console.warn(locale, 'unused translations:', extra.length);
  const notes = await readAssignment('docs-' + locale + '.js', '(window.DOCHI_NOTES ||= {})[' + JSON.stringify(locale) + '] = ');
  assert.equal(notes.length, sources.length, locale + ' changelog count');
  for (const [index, { html }] of sources.entries()) {
    assert.equal(notes[index], localize(html, key => dict[key]), locale + ' changelog ' + index);
  }
}
console.log(`Checked ${keys.size} source strings × ${locales.length} languages and ${sources.length} changelogs per language.`);
