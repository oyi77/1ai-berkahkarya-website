import { readdirSync, statSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const SITE_URL = 'https://berkahkarya.org';
const output = 'out';
const redirectsFile = 'public/_redirects';
const rootDir = process.cwd();

function walk(dir, acc = []) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) walk(path, acc);
    else if (entry.endsWith('.html')) acc.push(path);
  }
  return acc;
}

function normalize(path) {
  return path.replace(/\/+$/, '') || '/';
}

function parseRedirects(file) {
  const redirected = new Set();
  try {
    for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const source = trimmed.split(/\s+/)[0];
      if (!source || source === '*' || source.includes('*')) continue;
      redirected.add(normalize(source));
    }
  } catch {}
  return redirected;
}

function escapeXml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function inspectHtml(path) {
  const html = readFileSync(path, 'utf8');
  const mCanonical = html.match(/<link\s[^>]*rel="canonical"\s+href="([^"]*)"/i);
  const canonical = mCanonical ? mCanonical[1] : null;
  const mRobots = html.match(/<meta\s[^>]*name="robots"[^>]*content="([^"]*)"/i);
  const robots = mRobots ? mRobots[1] : null;
  const noindex = /noindex/i.test(robots || '');
  const mMetaRefresh = html.match(/<meta\s[^>]*http-equiv="refresh"[^>]*content="[^"]*;?\s*url=([^"]+)"/i);
  const metaRefresh = mMetaRefresh ? mMetaRefresh[1] : null;
  return { canonical, noindex, metaRefresh };
}

const files = walk(join(rootDir, output));
const redirected = parseRedirects(join(rootDir, redirectsFile));
const routes = new Map();

for (const file of files) {
  const relPath = relative(join(rootDir, output), file).split(sep).join('/');
  const localeMatch = relPath.match(/^(id|en)\//);
  if (!localeMatch) continue;
  if (relPath.startsWith('404/') || relPath === '404.html') continue;

  const locale = localeMatch[1];
  const routePart = relPath.slice(localeMatch[0].length);
  let path = `/${locale}/${routePart.replace(/index\.html$/, '').replace(/\.html$/, '')}`;
  path = path.replace(/\/+/g, '/') || '/';

  if (redirected.has(normalize(path))) continue;

  const { canonical, noindex, metaRefresh } = inspectHtml(file);
  if (noindex) continue;
  if (metaRefresh) continue;

  const loc = `${SITE_URL}${path}`;
  if (canonical && canonical !== loc) continue;

  const pathWithoutLocale = path.replace(/^\/(id|en)(?=\/|$)/, '') || '/';
  const entry = routes.get(pathWithoutLocale) || { loc: new Map() };
  entry.loc.set(locale, loc);
  routes.set(pathWithoutLocale, entry);
}

const ordered = [...routes.entries()].sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${ordered
  .map(([key, entry]) => {
    const idLoc = entry.loc.get('id');
    const enLoc = entry.loc.get('en');
    if (!idLoc || !enLoc || idLoc === enLoc) return '';
    const xdefault = idLoc;
    return `  <url>\n    <loc>${escapeXml(idLoc)}</loc>\n    <xhtml:link rel="alternate" hreflang="id" href="${escapeXml(idLoc)}"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(enLoc)}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(xdefault)}"/>\n  </url>`;
  })
  .filter(Boolean)
  .join('\n')}\n</urlset>\n`;

// Build output only: writing public/sitemap.xml dirtied every checkout,
// and Next has already copied public/ into out/ by the time this runs.
writeFileSync(join(rootDir, output, 'sitemap.xml'), xml);
const count = (xml.match(/<url>/g) || []).length;
console.log(`Generated sitemap with ${count} URLs from ${join(rootDir, output)}/.`);
