import { it } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = name => readFile(new URL(`../${name}`, import.meta.url), 'utf8');
const [en, tr] = await Promise.all(['en', 'tr'].map(async language => JSON.parse(await read(`_locales/${language}/messages.json`))));

it('has every text in both languages', () => {
  assert.deepEqual(Object.keys(tr), Object.keys(en));
  for (const { message } of [...Object.values(en), ...Object.values(tr)]) assert.ok(message.trim());
});

it('uses only texts that exist, and all of them', async () => {
  const sources = await Promise.all(['manifest.json', 'popup.html', 'popup.js'].map(read));
  const used = new Set([
    ...sources[0].matchAll(/__MSG_(\w+)__/g),
    ...sources[1].matchAll(/data-i18n(?:-title|-aria-label)?="(\w+)"/g),
    ...sources[2].matchAll(/\btext\('(\w+)'\)/g),
  ].map(match => match[1]));
  assert.deepEqual([...used].sort(), Object.keys(en).sort());
});

it('fits the limits of the extension stores', () => {
  for (const { extensionName, extensionDescription } of [en, tr]) {
    assert.ok(extensionName.message.length <= 45);
    assert.ok(extensionDescription.message.length <= 132);
  }
});
