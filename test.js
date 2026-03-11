const assert = require('assert');
const { Lfsr } = require('./index');

// 32-bit mode returns number
const rng32 = new Lfsr(16, [16, 14, 13, 11], 0xACE1);
assert.strictEqual(typeof rng32.next(), 'number');

// deterministic output
const a = new Lfsr(8, [8, 6, 5, 4], 1);
const b = new Lfsr(8, [8, 6, 5, 4], 1);
assert.strictEqual(a.next(), b.next());
assert.strictEqual(a.next(), b.next());

// never reaches zero state
const c = new Lfsr(8, [8, 6, 5, 4], 1);
for (let i = 0; i < 1000; i++) {
  assert.ok(c.next() > 0);
}

// full period (8-bit maximal LFSR cycles through 255 states)
const seen = new Set();
const d = new Lfsr(8, [8, 6, 5, 4], 1);
for (let i = 0; i < 255; i++) seen.add(d.next());
assert.strictEqual(seen.size, 255);

// random() returns 0-1
const r = new Lfsr(16, [16, 14, 13, 11], 123);
for (let i = 0; i < 100; i++) {
  const val = r.random();
  assert.ok(val >= 0 && val <= 1);
}

// BigInt mode (>32 bits)
const rng64 = new Lfsr(64, [64, 63, 61, 60], 1n);
assert.strictEqual(typeof rng64.next(), 'bigint');
assert.ok(rng64.state > 0n);

// BigInt deterministic
const e = new Lfsr(48, [48, 47, 21, 20], 0xABCDEFn);
const f = new Lfsr(48, [48, 47, 21, 20], 0xABCDEFn);
assert.strictEqual(e.next(), f.next());

// BigInt never reaches zero
const g = new Lfsr(48, [48, 47, 21, 20], 1n);
for (let i = 0; i < 1000; i++) {
  assert.ok(g.next() > 0n);
}

console.log('All tests passed');
