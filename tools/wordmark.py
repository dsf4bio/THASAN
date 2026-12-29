"""Disegna il logotipo THASAN: sei lettere che si allargano una dopo l'altra.

Ogni lettera è un'istanza diversa dello stesso carattere variabile (Roboto Flex, licenza OFL),
convertita in tracciati. Il peso cresce con la larghezza, così le aste restano dello stesso spessore.
Lo stato di partenza ("from") ha gli stessi punti e serve all'animazione di ingresso.

Uso:  pip install fonttools brotli
      npm pack @fontsource-variable/roboto-flex   (serve files/roboto-flex-latin-full-normal.woff2)
      python3 tools/wordmark.py <font.woff2> > src/data/wordmark.json
"""
import json, sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.basePen import BasePen
from fontTools.pens.boundsPen import BoundsPen

FONT = sys.argv[1]
WORD = 'THASAN'
STEM = 212          # spessore delle aste, in unità del carattere (2048 = corpo)
# spazio ottico tra i contorni delle lettere: TH, HA, AS, SA, AN
GAPS = [58, 26, 26, 14, 40]
LARGO = [25, 42, 64, 92, 122, 151]
ALTO = [25, 32, 41, 53, 68, 86]
CAP = 1456


class Path(BasePen):
    """Solo M, L, Q e Z assoluti: stessa struttura in ogni istanza, quindi interpolabile."""
    def __init__(self, gs, dx):
        super().__init__(gs); self.d = []; self.dx = dx
    def p(self, pt): return f'{round(pt[0] + self.dx)} {round(CAP - pt[1])}'
    def _moveTo(self, a): self.d.append('M' + self.p(a))
    def _lineTo(self, a): self.d.append('L' + self.p(a))
    def _qCurveToOne(self, a, b): self.d.append(f'Q{self.p(a)} {self.p(b)}')
    def _closePath(self): self.d.append('Z')


def instance(wdth, wght):
    f = TTFont(FONT)
    axes = {a.axisTag: a.defaultValue for a in f['fvar'].axes}
    axes.update(wdth=wdth, wght=wght, opsz=144)
    return instantiateVariableFont(f, axes)


def stem(font):
    """Spessore dell'asta della T a metà altezza."""
    g = font['glyf']['T'].getCoordinates(font['glyf'])[0]
    xs = sorted({x for x, y in g if y == 0})
    return xs[-1] - xs[0]


def fit(wdth):
    lo, hi = 100, 1000
    for _ in range(7):
        mid = (lo + hi) / 2
        lo, hi = (mid, hi) if stem(instance(wdth, mid)) < STEM else (lo, mid)
    return instance(wdth, round((lo + hi) / 2))


def compose(fonts):
    x, out = 0, []
    for i, (c, f) in enumerate(zip(WORD, fonts)):
        gs = f.getGlyphSet(); b = BoundsPen(gs); gs[c].draw(b)
        pen = Path(gs, x - b.bounds[0]); gs[c].draw(pen)
        out.append(''.join(pen.d))
        x += b.bounds[2] - b.bounds[0] + (GAPS[i] if i < 5 else 0)
    return round(x), out


def version(widths):
    w, to = compose([fit(v) for v in widths])
    lo, hi = 25, 151
    for _ in range(7):          # larghezza unica che dà la stessa misura complessiva
        mid = (lo + hi) / 2
        lo, hi = (mid, hi) if compose([fit(mid)] * 6)[0] < w else (lo, mid)
    w0, start = compose([fit((lo + hi) / 2)] * 6)
    return {'width': w, 'height': CAP, 'letters': [{'to': a, 'from': b} for a, b in zip(to, start)]}


json.dump({'largo': version(LARGO), 'alto': version(ALTO)}, sys.stdout, indent=1)
