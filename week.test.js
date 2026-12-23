const test = require('node:test');
const assert = require('node:assert');
const M = require('./week.js');
const three = ['breakfast', 'lunch', 'dinner'];
const meals = (w) => w.flatMap((d) => Object.values(d));

test('every ingredient is on a shop shelf', () => {
  for (const x of M.MEALS) for (const k of Object.keys(x.uses)) assert.ok(M.THINGS[k], `${x.name}: ${k}`);
});
test('fills seven days', () => {
  const w = M.plan({ slots: three });
  assert.strictEqual(w.length, 7);
  assert.ok(meals(w).every(Boolean));
});
test('the same seed gives the same week', () => {
  assert.deepStrictEqual(M.plan({ seed: 4 }), M.plan({ seed: 4 }));
  assert.notDeepStrictEqual(M.plan({ seed: 4 }), M.plan({ seed: 5 }));
});
test('dinners do not repeat in a week', () => {
  for (let seed = 1; seed <= 100; seed++) {
    const d = M.plan({ seed }).map((x) => x.dinner.name);
    assert.strictEqual(new Set(d).size, 7);
  }
});
test('weekday meals respect the time limit', () => {
  for (let seed = 1; seed <= 50; seed++) for (const day of M.plan({ seed, slots: three, weekday: 20 }).slice(0, 5)) for (const x of Object.values(day)) assert.ok(x.mins <= 20);
});
test('nothing is planned after it would have gone off', () => {
  for (let seed = 1; seed <= 50; seed++) M.plan({ seed, slots: three }).forEach((day, d) => Object.values(day).forEach((x) => assert.ok(M.keeps(x, d))));
});
test('avoided ingredients never appear', () => {
  for (let seed = 1; seed <= 50; seed++) for (const x of meals(M.plan({ seed, avoid: ['onion'] }))) assert.ok(!x || !('onion' in x.uses));
});
test('locked meals stay put when the rest changes', () => {
  for (const seed of [1, 2, 3]) assert.strictEqual(M.plan({ seed, locked: { '2-dinner': 'Rajma and rice' } })[2].dinner.name, 'Rajma and rice');
});
test('leaves a gap when nothing fits, without failing', () => {
  const w = M.plan({ weekday: 1 });
  assert.strictEqual(w[0].dinner, null);
  assert.ok(M.shopping(w, 2, []).length > 0);
});
test('shopping adds up across meals and people', () => {
  const x = M.MEALS.find((y) => y.name === 'Kanda poha');
  const list = M.shopping([{ breakfast: x }, { breakfast: x }], 3, []).flatMap((s) => s.items);
  assert.strictEqual(list.find((i) => i.name === 'poha').exact, 360);
  assert.strictEqual(list.find((i) => i.name === 'poha').total, 400);
});
test('things you already have are left off', () => {
  const list = M.shopping(M.plan({}), 2, ['onion']).flatMap((s) => s.items.map((i) => i.name));
  assert.ok(!list.includes('onion'));
});
test('amounts are written the way a shop would', () => {
  assert.strictEqual(M.amount(1200, 'g'), '1.2 kg');
  assert.strictEqual(M.amount(1000, 'ml'), '1 litre');
  assert.strictEqual(M.amount(3, ''), '3');
});
test('the week plan knows every kitchen item except five it never cooks with', () => {
  const shelves = Object.values(require('./engine.js').SHELVES).flat();
  assert.deepStrictEqual(shelves.filter((i) => !M.THINGS[i]).sort(), ['butter', 'coriander', 'corn', 'mint', 'soy sauce']);
});
test('meals that use the kitchen come up more often, within the same rules', () => {
  const have = ['okra', 'rajma', 'paneer', 'onion', 'tomato'];
  const share = (o) => { let n = 0; for (let seed = 1; seed <= 100; seed++) for (const x of meals(M.plan({ seed, ...o }))) n += M.owned(x, have); return n; };
  assert.ok(share({ have }) > share({}) * 1.1);
  for (let seed = 1; seed <= 50; seed++) {
    const w = M.plan({ seed, have });
    assert.strictEqual(new Set(w.map((x) => x.dinner.name)).size, 7);
    w.forEach((day, d) => Object.values(day).forEach((x) => assert.ok(M.keeps(x, d))));
  }
});
