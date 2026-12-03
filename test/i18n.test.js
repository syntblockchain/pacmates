const test = require('node:test');
const assert = require('node:assert/strict');
const I18n = require('../public/i18n.js');

test('the two languages carry exactly the same keys', () => {
  // Every string the page shows in one language exists in the other, so nothing renders as a raw key.
  const en = I18n.keys('en');
  const vi = I18n.keys('vi');
  const missingVi = en.filter((k) => !vi.includes(k));
  const missingEn = vi.filter((k) => !en.includes(k));
  assert.deepEqual(missingVi, [], `keys missing from vi: ${missingVi.join(', ')}`);
  assert.deepEqual(missingEn, [], `keys missing from en: ${missingEn.join(', ')}`);
  assert.ok(en.length > 40, 'the dictionary should cover the whole UI');
});

test('t() fills placeholders and falls back for unknown keys', () => {
  I18n.setLang('en');
  assert.equal(I18n.t('startGameN', { n: 3 }), 'Start game with 3 players');
  assert.equal(I18n.t('startGame1', { n: 1 }), 'Start game with 1 player');
  assert.equal(I18n.t('no-such-key'), 'no-such-key');
  I18n.setLang('vi');
  assert.equal(I18n.t('startGameN', { n: 3 }), 'Bắt đầu cuộc đua với 3 người chơi');
  assert.equal(I18n.t('no-such-key'), 'no-such-key');
  I18n.setLang('en');
});

test('engine and net messages show in Vietnamese, unknown ones pass through', () => {
  I18n.setLang('en');
  assert.equal(I18n.msg('Room not found!'), 'Room not found!');
  I18n.setLang('vi');
  assert.equal(I18n.msg('Room not found!'), 'Không tìm thấy phòng!');
  assert.equal(I18n.msg('Room is full (max 4 players)!'), 'Phòng đã đủ 4 người chơi!');
  // Dynamic messages: the reason in brackets survives the translation.
  assert.equal(I18n.msg("Couldn't create a room (network)."), 'Không tạo được phòng (network).');
  // Strings from anywhere else stay as they are rather than showing a half translation.
  assert.equal(I18n.msg('Something new the engine just invented'), 'Something new the engine just invented');
  I18n.setLang('en');
});

test('switching language notifies listeners once per change', () => {
  const seen = [];
  const off = I18n.on((lang) => seen.push(lang));
  I18n.setLang('vi');
  I18n.setLang('vi'); // no-op: same language
  I18n.setLang('en');
  off();
  I18n.setLang('vi');
  assert.deepEqual(seen, ['vi', 'en']);
});

test('unknown languages are refused', () => {
  const before = I18n.lang;
  I18n.setLang('fr');
  assert.equal(I18n.lang, before);
});