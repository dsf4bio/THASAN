# THASAN

Sito istituzionale di THASAN, *Your Business, Evolved*. Indirizzo: <https://thasan.eu>.

Sito statico in [Astro](https://astro.build): le pagine escono già pronte, l'unico JavaScript chiude il menu del telefono.

## Comandi

| Comando | Cosa fa |
| --- | --- |
| `npm install` | installa le dipendenze (Node 22.23.4 o successivo) |
| `npm run dev` | anteprima locale durante le modifiche |
| `npm run build` | crea il sito in `dist/` |
| `npm test` | controlla il sito costruito: collegamenti, intestazioni, niente tracciamento o risorse esterne |

## Dove si modifica

- `src/data/site.ts`: email, indirizzo, prodotti, voci del menu.
- `src/components/`: una sezione per file (Hero, Azienda, Attivita, Soluzioni, Metodo, Contatti).
- `src/pages/privacy.astro`: informativa. **Va rivista se cambiano hosting, posta o strumenti usati.**
- `src/styles/global.css`: colori, dimensioni del testo, spazi, griglia.
- `vercel.json`: regole di sicurezza. La CSP accetta solo file del sito: script, stili o contenuti esterni vengono bloccati.

## Regole visive

- **Logotipo:** le sei lettere si allargano una dopo l'altra, con aste dello stesso spessore. È "Evolved" detto con la tipografia. La stessa progressione torna nei passi del metodo e nell'indirizzo email. Due versioni: `largo` (computer) e `alto` (telefono).
- **Colori:** carta `#f3f2ee`, pietra `#e4e2db`, grafite `#1c1d1c`, un solo accento, rosso `#c4281a`, da usare poco.
- **Caratteri:** Mona Sans per tutto; Bodoni Moda solo per la carta del menu di DS Service.
- **Prodotti:** DS Service su bianco con la carta del ristorante; Ciaorder sul suo bordeaux `#430718` con i punti da cui parte l'ordine.

Il logotipo si rigenera con `tools/wordmark.py`, icone e immagine per le condivisioni con `tools/brand-assets.mjs`: le istruzioni sono all'inizio dei due file.

## Licenze dei caratteri

Mona Sans, Bodoni Moda e Roboto Flex (da cui è disegnato il logotipo) sono distribuiti con licenza SIL Open Font 1.1.
