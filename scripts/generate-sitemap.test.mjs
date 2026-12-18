import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const script = new URL('./generate-sitemap.mjs', import.meta.url).pathname;
const SITE = 'https://berkahkarya.org';

function html(path, { canonical = `${SITE}${path}`, robots = 'index, follow', refresh = null } = {}) {
  return `<!doctype html><html lang="${path.split('/')[1] || 'id'}"><head>`
    + `<meta name="robots" content="${robots}">`
    + `<link rel="canonical" href="${canonical}">`
    + (refresh ? `<meta http-equiv="refresh" content="0; url=${refresh}">` : '')
    + '</head><body></body></html>';
}

function writeRoute(root, path, content) {
  const file = join(root, 'out', path.replace(/^\//, ''), 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
}

function runFixture(setup) {
  const root = mkdtempSync(join(tmpdir(), 'sitemap-test-'));
  mkdirSync(join(root, 'public'), { recursive: true });
  mkdirSync(join(root, 'out'), { recursive: true });
  writeFileSync(join(root, 'public', '_redirects'), '');
  setup(root);
  const result = spawnSync(process.execPath, [script], { cwd: root, encoding: 'utf8' });
  const sitemap = result.status === 0 ? readFileSync(join(root, 'out', 'sitemap.xml'), 'utf8') : null;
  const wrotePublic = existsSync(join(root, 'public', 'sitemap.xml'));
  rmSync(root, { recursive: true, force: true });
  return { result, sitemap, wrotePublic };
}

test('includes only self-canonical indexable locale pairs, sorted and slash-normalized', () => {
  const { result, sitemap, wrotePublic } = runFixture((root) => {
    writeRoute(root, '/id/zeta/', html('/id/zeta/'));
    writeRoute(root, '/en/zeta/', html('/en/zeta/'));
    writeRoute(root, '/id/alpha/', html('/id/alpha/?utm=bad', { canonical: `${SITE}/id/alpha/?utm=bad` }));
    writeRoute(root, '/en/alpha/', html('/en/alpha/?utm=bad', { canonical: `${SITE}/en/alpha/?utm=bad` }));
    writeRoute(root, '/id/dynamic/portfolio-item/', html('/id/dynamic/portfolio-item/'));
    writeRoute(root, '/en/dynamic/portfolio-item/', html('/en/dynamic/portfolio-item/'));
  });

  assert.equal(result.status, 0, result.stderr);
  assert.match(sitemap, /<loc>https:\/\/berkahkarya\.org\/id\/dynamic\/portfolio-item\/<\/loc>/);
  assert.match(sitemap, /hreflang="en" href="https:\/\/berkahkarya\.org\/en\/dynamic\/portfolio-item\/"/);
  assert.doesNotMatch(sitemap, /alpha/);
  assert.ok(sitemap.indexOf('/dynamic/portfolio-item/') < sitemap.indexOf('/zeta/'));
  assert.doesNotMatch(sitemap, /<lastmod>/);
  assert.equal(wrotePublic, false, 'build must not rewrite tracked public/sitemap.xml');
});

test('excludes noindex, meta refresh, and _redirects sources', () => {
  const { result, sitemap } = runFixture((root) => {
    for (const locale of ['id', 'en']) {
      writeRoute(root, `/${locale}/keep/`, html(`/${locale}/keep/`));
      writeRoute(root, `/${locale}/noindex/`, html(`/${locale}/noindex/`, { robots: 'noindex, nofollow' }));
      writeRoute(root, `/${locale}/refresh/`, html(`/${locale}/refresh/`, { refresh: `/${locale}/keep/` }));
      writeRoute(root, `/${locale}/redirected/`, html(`/${locale}/redirected/`));
    }
    writeFileSync(join(root, 'public', '_redirects'), '/id/redirected /id/keep 301\n/en/redirected /en/keep 301\n');
  });

  assert.equal(result.status, 0, result.stderr);
  assert.match(sitemap, /\/id\/keep\//);
  assert.doesNotMatch(sitemap, /noindex|refresh|redirected/);
});

test('omits unpaired locale routes', () => {
  const { result, sitemap } = runFixture((root) => {
    writeRoute(root, '/id/paired/', html('/id/paired/'));
    writeRoute(root, '/en/paired/', html('/en/paired/'));
    writeRoute(root, '/id/id-only/', html('/id/id-only/'));
  });

  assert.equal(result.status, 0, result.stderr);
  assert.match(sitemap, /\/id\/paired\//);
  assert.doesNotMatch(sitemap, /id-only/);
});

test('fails cleanly when out is missing', () => {
  const root = mkdtempSync(join(tmpdir(), 'sitemap-missing-'));
  mkdirSync(join(root, 'public'));
  writeFileSync(join(root, 'public', '_redirects'), '');
  const result = spawnSync(process.execPath, [script], { cwd: root, encoding: 'utf8' });
  rmSync(root, { recursive: true, force: true });

  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /ENOENT|no such file or directory/i);
});
