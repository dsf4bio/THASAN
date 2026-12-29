// Animazione di ingresso del logotipo: dalle lettere tutte uguali a quelle che si allargano.
// Scrive src/styles/wordmark.css da src/data/wordmark.json (si lancia da solo prima di dev e build).
// I browser che non animano "d" (Safari) mostrano subito il logotipo finale.
import fs from 'node:fs';

const data = JSON.parse(fs.readFileSync(new URL('../src/data/wordmark.json', import.meta.url), 'utf8'));
let frames = '';
let rules = '';
for (const [version, { letters }] of Object.entries(data)) {
  letters.forEach((l, i) => {
    const name = `evolve-${version}-${i}`;
    frames += `@keyframes ${name}{from{d:path("${l.from}")}}\n`;
    rules += `  .wm-${version}.is-animated path:nth-child(${i + 1}){animation:${name} 1.3s cubic-bezier(.65,0,.1,1) .25s backwards}\n`;
  });
}
fs.writeFileSync(new URL('../src/styles/wordmark.css', import.meta.url), `/* generato da tools/wordmark-css.mjs */
${frames}@media (prefers-reduced-motion: no-preference){
${rules}}
`);
