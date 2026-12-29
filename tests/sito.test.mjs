// Controlli sul sito già costruito:  npm run build && npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const dist = new URL('../dist/', import.meta.url);
const read = (f) => fs.readFileSync(new URL(f, dist), 'utf8');
const pages = Object.fromEntries(['index.html', 'privacy.html', '404.html'].map((f) => [f, read(f)]));
const assets = fs.readdirSync(new URL('_astro/', dist));

test('nessuna risorsa caricata da altri siti', () => {
  for (const [name, html] of Object.entries(pages)) {
    for (const [, url] of html.matchAll(/<(?:script|img|iframe|source|video|audio)[^>]*\ssrc="([^"]+)"/g)) assert.match(url, /^\//, `${name}: ${url}`);
    for (const [tag] of html.matchAll(/<link [^>]*>/g)) if (!/rel="canonical"/.test(tag)) assert.match(tag, /href="\//, `${name}: ${tag}`);
  }
  for (const f of assets.filter((a) => a.endsWith('.css'))) assert.doesNotMatch(read(`_astro/${f}`), /url\(["']?https?:|@import/, f);
});

test('niente moduli, cookie, archiviazione o strumenti di tracciamento', () => {
  const code = Object.values(pages).join('') + assets.filter((a) => a.endsWith('.js')).map((a) => read(`_astro/${a}`)).join('');
  assert.doesNotMatch(code, /<form|<input|<iframe|document\.cookie|localStorage|sessionStorage|sendBeacon|fetch\(|XMLHttpRequest|gtag|googletagmanager|google-analytics|fbq\(|plausible|_vercel\/insights/i);
});

test('niente stili o script in linea: la CSP li bloccherebbe', () => {
  for (const [name, html] of Object.entries(pages)) {
    assert.doesNotMatch(html, /<style|\sstyle="|\son[a-z]+="/, name);
    for (const [tag] of html.matchAll(/<script[^>]*>/g)) assert.match(tag, /src=|application\/ld\+json/, `${name}: ${tag}`);
  }
});

test('collegamenti interni: pagine e sezioni esistono', () => {
  const ids = new Set([...pages['index.html'].matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const [name, html] of Object.entries(pages)) {
    const own = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
    for (const [, href] of html.matchAll(/<a [^>]*href="([^"]+)"/g)) {
      if (href.startsWith('#')) assert.ok(own.has(href.slice(1)), `${name}: ${href}`);
      else if (href.startsWith('/#')) assert.ok(ids.has(href.slice(2)), `${name}: ${href}`);
      else if (href.startsWith('/')) assert.ok(href === '/' || pages[`${href.slice(1)}.html`], `${name}: ${href}`);
      else assert.match(href, /^(https:\/\/|mailto:info@thasan\.eu$)/, `${name}: ${href}`);
    }
  }
});

test('prodotti: siti giusti e descrizione concordata', () => {
  const home = pages['index.html'];
  assert.match(home, /href="https:\/\/dsfabio\.com"[^>]*>Scopri DS Service/);
  assert.match(home, /href="https:\/\/ciaorder\.com"[^>]*>Scopri Ciaorder/);
  assert.equal(home.match(/A THASAN Company/g).length, 2);
});

test('intestazioni in ordine e metadati presenti', () => {
  for (const [name, html] of Object.entries(pages)) {
    const levels = [...html.matchAll(/<h([1-6])/g)].map((m) => +m[1]);
    assert.equal(levels.filter((l) => l === 1).length, 1, name);
    levels.reduce((a, b) => (assert.ok(b <= a + 1, `${name}: h${a} → h${b}`), b), 0);
    assert.match(html, /<html lang="it"/);
    assert.match(html, /<title>[^<]{5,65}<\/title>/);
    assert.match(html, /property="og:image" content="https:\/\/thasan\.eu\/og\.png"/);
  }
  assert.ok(fs.existsSync(new URL('og.png', dist)));
  JSON.parse(pages['index.html'].match(/ld\+json">(.*?)<\/script>/s)[1]);
});
