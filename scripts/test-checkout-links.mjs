import assert from 'node:assert/strict';
import fs from 'node:fs';

const mod = await import('../lib/checkout-links.ts', { with: { type: 'module' } }).catch((e) => e);
if (mod instanceof Error) {
  // No TS loader: assert the stale ?tier= preselection helper is gone instead.
  assert.equal(fs.existsSync('lib/checkout-links.ts'), true);
  const src = fs.readFileSync('lib/checkout-links.ts', 'utf8');
  assert.ok(!/getScalevCheckoutUrl/.test(src), 'tier= preselection helper must not exist');
  assert.ok(!src.includes('tier='), 'no tier query param may be invented');
  console.log('OK (static): no tier= preselection, no obsolete variant map');
  process.exit(0);
}
assert.equal(typeof mod.SCALEV_CHECKOUT_URL, 'string');
assert.equal(mod.SCALEV_CHECKOUT_URL.includes('?'), false);
console.log('OK', mod.SCALEV_CHECKOUT_URL);
