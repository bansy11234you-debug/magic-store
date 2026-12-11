import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCartTotal,
  canElementScrollInDirection,
  findProductById,
  pickRandomFortune,
  processCheckout,
  resolveAlchemyRecipe,
} from './magicMarketLogic';
import { FORTUNES, PRODUCTS, withBaseUrl } from '../data/magicMarketData';

test('calculateCartTotal sums product prices accurately', () => {
  const pen = findProductById(1)!;
  const hourglass = findProductById(8)!;
  assert.equal(calculateCartTotal([pen, hourglass]), 45);
  assert.equal(calculateCartTotal([]), 0);
});

test('processCheckout rejects empty cart', () => {
  const result = processCheckout([], 100);
  assert.deepEqual(result, { ok: false, reason: 'empty' });
});

test('processCheckout rejects when user stars are insufficient', () => {
  const hourglass = findProductById(8)!; // 30 stars
  const result = processCheckout([hourglass], 20);
  assert.deepEqual(result, { ok: false, reason: 'insufficient', shortage: 10 });
});

test('processCheckout succeeds, deducts stars, and generates owl receipt', () => {
  const pen = findProductById(1)!; // 15 stars
  const eraser = findProductById(2)!; // 10 stars
  const result = processCheckout([pen, eraser], 100, () => 0.5);
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.nextStars, 75);
    assert.equal(result.receipt.totalCost, 25);
    assert.equal(result.receipt.receiptNo, '#OWL-5500');
    assert.equal(result.receipt.items.length, 2);
  }
});

test('resolveAlchemyRecipe matches symmetric ingredient pairs', () => {
  const r1 = resolveAlchemyRecipe([
    { emoji: '🐸', name: '개구리 발가락' },
    { emoji: '⭐', name: '분홍 별가루' },
  ]);
  const r2 = resolveAlchemyRecipe([
    { emoji: '⭐', name: '분홍 별가루' },
    { emoji: '🐸', name: '개구리 발가락' },
  ]);
  assert.equal(r1.title, '짝사랑 시선 강탈 묘약 💖');
  assert.equal(r2.title, r1.title);
});

test('resolveAlchemyRecipe matches identical ingredient pairs', () => {
  const r = resolveAlchemyRecipe([
    { emoji: '🍄', name: '은하수 버섯' },
    { emoji: '🍄', name: '은하수 버섯' },
  ]);
  assert.equal(r.title, '무지개 버섯 웃음 가루 🍄');
});

test('pickRandomFortune returns a valid fortune entry', () => {
  const f = pickRandomFortune(() => 0);
  assert.equal(f, FORTUNES[0]);
  assert.equal(PRODUCTS.length, 8);
});

test('all 8 products include generated product image paths', () => {
  assert.equal(PRODUCTS.length, 8);
  for (const product of PRODUCTS) {
    assert.ok(
      product.imageSrc.startsWith('/src/assets/images/') && product.imageSrc.endsWith('.jpg'),
      `Missing generated image for ${product.name}`
    );
  }
});

test('withBaseUrl prefixes root-relative asset paths for subpath deployments', () => {
  assert.equal(
    withBaseUrl('/src/assets/images/test.jpg', '/magic-store/'),
    '/magic-store/src/assets/images/test.jpg'
  );
  assert.equal(
    withBaseUrl('src/assets/images/test.jpg', '/magic-store'),
    '/magic-store/src/assets/images/test.jpg'
  );
  assert.equal(
    withBaseUrl('/src/assets/images/test.jpg', '/'),
    '/src/assets/images/test.jpg'
  );
});

test('canElementScrollInDirection locks background chaining at boundaries', () => {
  // Non-overflowing container cannot scroll in any direction
  assert.equal(canElementScrollInDirection(0, 600, 600, -10), false);
  assert.equal(canElementScrollInDirection(0, 600, 600, 10), false);

  // At top: finger drag up (deltaY < 0 -> scroll down) allowed; finger drag down (deltaY > 0 -> scroll up) blocked
  assert.equal(canElementScrollInDirection(0, 500, 750, -12), true);
  assert.equal(canElementScrollInDirection(0, 500, 750, 12), false);

  // In middle: both directions allowed
  assert.equal(canElementScrollInDirection(100, 500, 750, -12), true);
  assert.equal(canElementScrollInDirection(100, 500, 750, 12), true);

  // At bottom: finger drag up (deltaY < 0 -> scroll down) blocked; finger drag down (deltaY > 0 -> scroll up) allowed
  assert.equal(canElementScrollInDirection(250, 500, 750, -12), false);
  assert.equal(canElementScrollInDirection(250, 500, 750, 12), true);
});
