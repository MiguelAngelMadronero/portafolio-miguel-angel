import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import test from 'node:test';
import config from '../astro.config.mjs';

const root = new URL(config.base + '/', config.site);
const files = await readdir('dist', { recursive: true });
const read = (file) => readFile(join('dist', file), 'utf8');

test('solo se distribuyen recursos públicos y páginas estáticas', () => {
  for (const file of files) {
    assert.doesNotMatch(
      file,
      /(^|[\\/])(?:\.env.*|\.gitignore|astro\.config\.mjs|package(?:-lock)?\.json|tsconfig\.json|README\.md|(?:types|content)\.d\.ts|content-(?:assets|modules)\.mjs|data-store\.json|settings\.json)$/i,
      file,
    );
  }
});

test('el sitemap incluye cada página indexable una vez y excluye la 404', async () => {
  const xml = await read('sitemap.xml');
  const urls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), match => match[1]);
  const pages = files.filter(file => file.endsWith('index.html'));
  const titles = new Set();
  const descriptions = new Set();

  assert.equal(urls.length, pages.length);
  for (const file of pages) {
    const route = file.replaceAll('\\', '/').replace(/index\.html$/, '');
    const url = new URL(route, root).href;
    const html = await read(file);
    assert.ok(urls.includes(url), url);
    assert.ok(html.includes(`rel="canonical" href="${url}"`), file);
    assert.equal(html.match(/<h1\b/g)?.length, 1, file);
    assert.doesNotMatch(html, /name="robots" content="noindex/);
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    const description = html.match(/name="description" content="([^"]+)"/)?.[1];
    assert.ok(title && !titles.has(title), file);
    assert.ok(description && !descriptions.has(description), file);
    titles.add(title);
    descriptions.add(description);
    for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
      const dest = new URL(href, url);
      if (dest.origin !== root.origin) continue;
      assert.ok(urls.includes(dest.origin + dest.pathname), `${file} → ${href}`);
    }
  }
  assert.match(await read('404.html'), /name="robots" content="noindex/);
  assert.ok((await read('robots.txt')).includes(new URL('sitemap.xml',root).href));
});
