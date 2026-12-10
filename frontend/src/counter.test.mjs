import { test } from 'node:test';
import assert from 'node:assert/strict';
import { counter } from './counter.mjs';
test('Incrementar, disminuir y reiniciar el contador', () => {
  assert.equal(counter(0,'increment'),1);
  assert.equal(counter(1,'decrement'),0);
  assert.equal(counter(7,'reset'),0);
});
