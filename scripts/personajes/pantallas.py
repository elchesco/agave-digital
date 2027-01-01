"""Dibuja src/pantallas/escritorio.svg (fondo de Messenger) y src/pantallas/tocada.svg (fondo de Reproductor).
Correr: python3 scripts/personajes/pantallas.py"""
import math, pathlib, random
random.seed(5)
L = '#180E22'
SALIDA = pathlib.Path(__file__).resolve().parents[2] / 'src/pantallas'
SALIDA.mkdir(exist_ok=True)
CABEZA = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 675" width="1080" height="1350">'

def hexa(cx, cy, r):
    return ' '.join(f'{cx+r*math.cos(math.pi/3*i-math.pi/2):.1f},{cy+r*math.sin(math.pi/3*i-math.pi/2):.1f}' for i in range(6))

# escritorio: cielo de hexágonos y campo de agaves
o = [CABEZA, '<rect width="540" height="675" fill="#2F8FE0"/>']
a = o.append
for r, c in [(430, '#3E9DE8'), (350, '#52ACEF'), (270, '#6BBCF4'), (190, '#88CCF8')]:
    a(f'<polygon points="{hexa(270, 300, r)}" fill="{c}"/>')
def nube(x, y, s):
    a(f'<path transform="translate({x} {y}) scale({s})" d="M-44 14A15 15 0 0 1 -34 -12A22 22 0 0 1 6 -22A19 19 0 0 1 38 -8A12 12 0 0 1 42 14Z" fill="#fff" stroke="{L}" stroke-width="{2.6/s:.2f}" stroke-linejoin="round"/>')
nube(18, 90, .9); nube(528, 60, .8); nube(520, 330, .7); nube(6, 360, .6)
a(f'<path d="M-6 500Q120 440 290 494T546 470V675H-6Z" fill="#3FB56B" stroke="{L}" stroke-width="3"/>')
a(f'<path d="M-6 560Q200 500 546 552V675H-6Z" fill="#2F9C5C" stroke="{L}" stroke-width="3"/>')
def agave(x, y, s):
    for k in sorted(range(-4, 5), key=lambda v: -abs(v)):
        g = k * .32; l = s * (30 - 2 * abs(k)); w = s * 4.6; tx, ty = x + l * math.sin(g), y - l * math.cos(g); px, py = math.cos(g), math.sin(g); mx, my = x + l * .4 * math.sin(g), y - l * .4 * math.cos(g)
        a(f'<path d="M{x:.1f} {y:.1f}Q{mx-w*px:.1f} {my-w*py:.1f} {tx:.1f} {ty:.1f}Q{mx+w*px:.1f} {my+w*py:.1f} {x:.1f} {y:.1f}Z" fill="{["#4FC6C0", "#37A9B0"][k % 2]}" stroke="{L}" stroke-width="2" stroke-linejoin="round"/>')
for y, s, n, d in [(516, .7, 9, 0), (560, .95, 7, 40), (606, 1.2, 6, 0)]:
    for i in range(n): agave(-6 + d + i * 552 / (n - 1 if not d else n - .5), y, s)
a('</svg>')
(SALIDA / 'escritorio.svg').write_text('\n'.join(o))

# tocada: hexágonos rosas y notas que salen del aparato
o = [CABEZA, '<rect width="540" height="675" fill="#A81558"/>']
a = o.append
for r, c in [(470, '#B91C64'), (380, '#CB2770'), (290, '#DD357E'), (205, '#EC498D')]:
    a(f'<polygon points="{hexa(270, 210, r)}" fill="{c}"/>')
def nota(x, y, s, g, c):
    a(f'<g transform="translate({x} {y}) rotate({g}) scale({s})" fill="{c}" stroke="{L}" stroke-width="2.6" stroke-linejoin="round"><path d="M-8 12V-14L12 -19V7H8V-10L-4 -7V12Z"/><ellipse cx="-10" cy="13" rx="6.4" ry="5"/><ellipse cx="6" cy="8" rx="6.4" ry="5"/></g>')
nota(506, 34, .95, 12, '#FFD23F'); nota(474, 76, .7, -10, '#7FF0DC')
a('</svg>')
(SALIDA / 'tocada.svg').write_text('\n'.join(o))
