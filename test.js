const test = require('node:test');
const assert = require('node:assert');
const F = require('./engine.js');
const all = Object.values(F.SHELVES).flat();

test('every ingredient in a dish is on a shelf', () => {
  for (const d of F.DISHES) for (const i of [...d.needs, ...d.nice]) assert.ok(all.includes(i), `${d.name}: ${i}`);
});
test('dish names are unique', () => {
  assert.strictEqual(new Set(F.DISHES.map((d) => d.name)).size, F.DISHES.length);
});
test('an empty kitchen offers nothing', () => {
  assert.deepStrictEqual(F.options([], { maxMissing: 2 }), []);
  assert.strictEqual(F.spin([], Math.random), null);
});
test('a full kitchen can cook everything', () => {
  assert.strictEqual(F.options(all).length, F.DISHES.length);
});
test('only offers dishes you have everything for', () => {
  const o = F.options(['rice', 'lemon']);
  assert.deepStrictEqual(o.map((m) => m.dish.name), ['Lemon rice']);
});
test('can allow one thing missing, and names it', () => {
  const o = F.options(['rice'], { maxMissing: 1 });
  assert.deepStrictEqual(o.find((m) => m.dish.name === 'Lemon rice').missing, ['lemon']);
});
test('respects the time limit', () => {
  assert.ok(F.options(all, { maxMins: 15 }).every((m) => m.dish.mins <= 15));
});
test('does not land on the same dish twice running', () => {
  const o = F.options(['rice', 'lemon', 'curd']);
  for (let i = 0; i < 50; i++) assert.notStrictEqual(F.spin(o, Math.random, 'Lemon rice').dish.name, 'Lemon rice');
});
test('spin covers the whole list from lowest to highest number', () => {
  const o = F.options(all);
  assert.strictEqual(F.spin(o, () => 0).dish.name, o[0].dish.name);
  assert.strictEqual(F.spin(o, () => 0.999999999).dish.name, o[o.length - 1].dish.name);
});
test('best buy really opens up that many dishes', () => {
  const have = ['rice', 'onion', 'curd'];
  const b = F.bestBuy(have, {});
  assert.strictEqual(F.options([...have, b.item]).length - F.options(have).length, b.gain);
});
