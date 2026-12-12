import test from 'node:test';
import assert from 'node:assert/strict';
import { checkKoreanScripts, checkTerms, localize } from './changelog-i18n.mjs';

test('Korean text rejects mixed scripts but allows product names', () => {
  checkKoreanScripts({ poses: 'NPC 기본 동작에 기어가기와 춤 3종을 추가했습니다.' });
  assert.throws(() => checkKoreanScripts({ poses: '爬行 동작 추가' }), /unexpected text/);
});

test('localized text allows expected scripts and names preserved from the source', () => {
  checkTerms('ja', 'NPC poses', 'NPC の基本ポーズ');
  checkTerms('zh', 'NPC poses', 'NPC 内置动作');
  checkTerms('ru', 'Author 도치', 'Автор 도치');
  assert.throws(() => checkTerms('ja', 'Keep using', '继续使用する'), /Simplified Chinese/);
  assert.throws(() => checkTerms('fr', 'NPC poses', '动作 du PNJ'), /unexpected text/);
  assert.throws(() => checkTerms('zh', 'NPC poses', 'NPC ポーズ'), /unexpected text/);
});

test('translations retain literal URLs, mod names, shortcuts, values and lists', () => {
  const url = 'https://gdochi.github.io/DRM/#mwent/version-0-1-5';
  for (const [key, value] of [
    [url, url.replace('version', 'versión')],
    ['Better Combat support', 'Mejoras de combate'],
    ['Press Ctrl+S', 'Pulsa Ctrl+X'],
    ['Forge 1.20.1', 'Forge 1.21.1'],
    ['- First\n- Second', 'Primero\n- Segundo'],
  ]) assert.throws(() => checkTerms('es', key, value), /missing/);
  checkTerms('es', 'Better Combat support', 'Compatibilidad con Better Combat');
});

test('inline placeholders preserve markup and may change order, never count', () => {
  const source = '<p>Press <code>A</code> then <code>B</code>.</p>';
  assert.equal(localize(source, () => '{2} 키를 누르기 전에 {1} 키를 누르세요.'),
    '<p><code>B</code> 키를 누르기 전에 <code>A</code> 키를 누르세요.</p>');
  for (const bad of ['{1}', '{1} {1}', '{1} {3}']) {
    assert.throws(() => localize(source, () => bad), /Invalid placeholders/);
  }
});
