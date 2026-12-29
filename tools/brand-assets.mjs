// Icone e immagine per le condivisioni, ricavate dal logotipo.
// Serve Playwright con Chromium:  node tools/brand-assets.mjs
import fs from 'node:fs';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = new URL('..', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root));
const { largo } = JSON.parse(read('src/data/wordmark.json'));
const paths = largo.letters.map((l) => `<path d="${l.to}"/>`).join('');
const font = read('node_modules/@fontsource-variable/mona-sans/files/mona-sans-latin-wdth-normal.woff2').toString('base64');

// icona: la T stretta e una barra larga, inizio e fine del logotipo in due segni
const icon = (r) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="${r}" fill="#1c1d1c"/><path fill="#f3f2ee" d="M10 14h44v9H37v27H27V23H10z"/></svg>`;
fs.writeFileSync(new URL('public/favicon.svg', root), icon(0));

const browser = await chromium.launch();
const shot = async (html, width, height, file) => {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(`<style>*{margin:0;box-sizing:border-box}svg{display:block;width:100%}</style>${html}`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
  await page.screenshot({ path: new URL(`public/${file}`, root).pathname });
  await page.close();
};
for (const [file, size] of [['icon-32.png', 32], ['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]])
  await shot(icon(0), size, size, file);
await shot(`<style>@font-face{font-family:M;src:url(data:font/woff2;base64,${font});font-weight:200 900;font-stretch:75% 125%}
body{width:1200px;height:630px;padding:56px;background:#f3f2ee;color:#1c1d1c;font:500 60px/1 M;letter-spacing:-.04em;display:flex;flex-direction:column;justify-content:space-between}</style>
<svg viewBox="0 -26 ${largo.width} ${largo.height + 52}" fill="currentColor">${paths}</svg><p>Your Business, Evolved</p>`, 1200, 630, 'og.png');
await browser.close();
