const test = require('node:test');
const assert = require('node:assert');
const L = require('./lib.js');

test('fitRect keeps a tall item whole and centred', () => {
  const r = L.fitRect(1000, 3000, 2000, 1500, 0.08);
  assert.strictEqual(Math.round(r.h), Math.round(1500 * 0.84));
  assert.ok(r.w <= 2000 * 0.84);
  assert.strictEqual(Math.round(r.x + r.w / 2), 1000);
  assert.strictEqual(Math.round(r.y + r.h / 2), 750);
});

test('fitRect keeps a wide item whole', () => {
  const r = L.fitRect(4000, 1000, 2000, 1500, 0.08);
  assert.strictEqual(Math.round(r.w), Math.round(2000 * 0.84));
  assert.ok(r.h < 1500);
});

test('autoLevels stretches a dull photo gently, keeping mid-tones centred', () => {
  const hist = new Array(256).fill(0);
  for (let v = 60; v <= 180; v++) hist[v] = 10;
  const { gain, offset } = L.autoLevels(hist);
  assert.ok(gain > 1.3 && gain <= 1.6);
  assert.ok(Math.abs(120 * gain + offset - 127.5) < 3);
});

test('autoLevels never turns a narrow-range photo dark', () => {
  const hist = new Array(256).fill(0);
  hist[119] = 500; hist[132] = 500;
  const { gain, offset } = L.autoLevels(hist);
  assert.ok(119 * gain + offset > 80);
  assert.ok(132 * gain + offset < 175);
});

test('autoLevels leaves a full-range photo alone', () => {
  const hist = new Array(256).fill(5);
  const { gain, offset } = L.autoLevels(hist);
  assert.ok(Math.abs(gain - 1) < 0.1);
  assert.ok(Math.abs(offset) < 10);
});

test('cleanListing trims title and tags to Etsy limits', () => {
  const tags = Array.from({ length: 20 }, (_, i) => 'Vintage Teak No ' + i + ' extra long words here');
  tags.push(tags[0]);
  const out = L.cleanListing({ title: ('Hand carved teak box ').repeat(12), tags });
  assert.ok(out.title.length <= 140);
  assert.ok(!out.title.endsWith(' '));
  assert.strictEqual(out.tags.length, 13);
  assert.ok(out.tags.every(t => t.length <= 20 && t === t.toLowerCase()));
  assert.strictEqual(new Set(out.tags).size, 13);
});

test('cleanListing tolerates missing fields', () => {
  const out = L.cleanListing({});
  assert.strictEqual(out.title, '');
  assert.deepStrictEqual(out.tags, []);
  assert.deepStrictEqual(out.styling, []);
});

test('cmToIn and inToCm round to one decimal', () => {
  assert.strictEqual(L.cmToIn(30), 11.8);
  assert.strictEqual(L.inToCm(10), 25.4);
});

test('looksLikeImage accepts phone photos with odd or missing types', () => {
  assert.ok(L.looksLikeImage({ type: 'image/jpeg', name: 'a.jpg' }));
  assert.ok(L.looksLikeImage({ type: 'image/heic', name: 'IMG_0001.HEIC' }));
  assert.ok(L.looksLikeImage({ type: '', name: 'IMG_0001.HEIC' }));
  assert.ok(L.looksLikeImage({ type: '', name: 'photo.jpeg' }));
  assert.ok(L.looksLikeImage({ type: 'image/jpg', name: 'x' }));
  assert.ok(!L.looksLikeImage({ type: 'application/pdf', name: 'a.pdf' }));
  assert.ok(!L.looksLikeImage({ type: 'video/mp4', name: 'a.mp4' }));
});
