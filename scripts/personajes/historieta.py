"""Dibuja src/historieta/pagina.svg (papel y fondos de las viñetas) y src/historieta/marcos.svg (los marcos, que van encima).
Correr: python3 scripts/personajes/historieta.py"""
import math, pathlib, random
random.seed(9)
L = '#180E22'
SALIDA = pathlib.Path(__file__).resolve().parents[2] / 'src/historieta'
SALIDA.mkdir(exist_ok=True)
V1, V2, V3 = '12,50 236,50 208,188 12,188', '249,50 528,50 528,188 221,188', '12,200 528,200 528,514 12,514'
CABEZA = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 675" width="1080" height="1350">'

def trama(x0, x1, y0, y1, r0, r1, c, paso=8):
    """Puntos de imprenta que crecen de r0 a r1; cada renglón es una sola línea punteada."""
    n = int((y1 - y0) / (paso * .866))
    for i in range(n + 1):
        r = r0 + (r1 - r0) * i / n
        a(f'<path d="M{x0 + (paso/2 if i % 2 else 0):.1f} {y0 + i*paso*.866:.1f}H{x1}" stroke="{c}" stroke-width="{2*r:.2f}" stroke-linecap="round" stroke-dasharray="0 {paso}"/>')

def rayos(cx, cy, n, r, c, ancho=.5):
    for i in range(n):
        g = math.tau * i / n + random.uniform(-.03, .03); d = math.pi / n * ancho * random.uniform(.6, 1.3)
        a(f'<polygon points="{cx},{cy} {cx+r*math.cos(g-d):.1f},{cy+r*math.sin(g-d):.1f} {cx+r*math.cos(g+d):.1f},{cy+r*math.sin(g+d):.1f}" fill="{c}"/>')

def estrella(cx, cy, n, r, k, c, borde=3.5):
    p = []
    for i in range(2 * n):
        q = r * (k if i % 2 else random.uniform(.84, 1.12)); g = math.pi * i / n - math.pi / 2
        p.append(f'{cx+q*math.cos(g):.1f},{cy+q*math.sin(g):.1f}')
    a(f'<polygon points="{" ".join(p)}" fill="{c}" stroke="{L}" stroke-width="{borde}" stroke-linejoin="round"/>')

o = [CABEZA, '<rect width="540" height="675" fill="#FFF6E3"/>']
a = o.append
for i, v in enumerate((V1, V2, V3)): a(f'<clipPath id="v{i+1}"><polygon points="{v}"/></clipPath>')
# viñeta 1: la noche en que cae el servidor
a('<g clip-path="url(#v1)"><rect x="12" y="50" width="226" height="140" fill="#4A2397"/>')
rayos(122, 122, 22, 240, '#6236B8'); trama(12, 240, 130, 190, .4, 3.0, '#2D1268')
a('</g>')
# viñeta 2: ella responde
a('<g clip-path="url(#v2)"><rect x="220" y="50" width="310" height="140" fill="#1FB9A6"/>')
rayos(458, 120, 30, 330, '#55DBC6'); trama(220, 530, 140, 190, .3, 2.6, '#0E8F83'); a('</g>')
# viñeta 3: el golpe
a('<g clip-path="url(#v3)"><rect x="12" y="200" width="516" height="316" fill="#2A9FE0"/>')
rayos(416, 292, 34, 560, '#5CC4F4'); trama(12, 530, 400, 516, .3, 3.3, '#1670B8')
estrella(416, 292, 13, 104, .66, '#FFD23F'); estrella(416, 292, 13, 70, .62, '#FFF6E3', 2.6)
a('</g></svg>')
(SALIDA / 'pagina.svg').write_text('\n'.join(o))
(SALIDA / 'marcos.svg').write_text('\n'.join([CABEZA] + [f'<polygon points="{v}" fill="none" stroke="{L}" stroke-width="4.5" stroke-linejoin="round"/>' for v in (V1, V2, V3)] + ['</svg>']))
