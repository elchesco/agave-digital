"""Dibuja src/rotulo/puesto.svg: letrero, toldo, muro con los hexágonos de la base y mostrador.
Correr: python3 scripts/personajes/rotulo.py"""
import math, pathlib
L = '#180E22'
SALIDA = pathlib.Path(__file__).resolve().parents[2] / 'src/rotulo'
SALIDA.mkdir(exist_ok=True)

def hexa(cx, cy, r):
    return ' '.join(f'{cx+r*math.cos(math.pi/3*i-math.pi/2):.1f},{cy+r*math.sin(math.pi/3*i-math.pi/2):.1f}' for i in range(6))

o = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 675" width="1080" height="1350">', '<rect width="540" height="675" fill="#E8741A"/>']
a = o.append
for r, c in [(372, '#EE8420'), (312, '#F39527'), (254, '#F8A730'), (200, '#FCBA3C'), (150, '#FFCB4E'), (104, '#FFDB6B')]:
    a(f'<polygon points="{hexa(270, 268, r)}" fill="{c}"/>')

# letrero colgante
a(f'<path d="M462 140V186M518 140V186" stroke="{L}" stroke-width="5"/><path d="M462 140V186M518 140V186" stroke="#FFD23F" stroke-width="1.6" stroke-dasharray="4 3"/>')
a(f'<rect x="444" y="180" width="92" height="62" rx="9" fill="{L}"/><rect x="448" y="184" width="84" height="54" rx="6" fill="#2A1254" stroke="#2EE6C5" stroke-width="2.5"/>')

# toldo: franjas en perspectiva con faldón de ondas
n, y0, y1, y2 = 12, 108, 142, 151
for i in range(n):
    c, s = [('#1FB5A3', '#14897F'), ('#FFF1CF', '#DDBFA6')][i % 2]
    x0, x1 = 22 + 496 / n * i, 22 + 496 / n * (i + 1)
    b0, b1 = -6 + 552 / n * i, -6 + 552 / n * (i + 1)
    a(f'<polygon points="{x0:.1f},{y0} {x1:.1f},{y0} {b1:.1f},{y1} {b0:.1f},{y1}" fill="{c}" stroke="{L}" stroke-width="2.4" stroke-linejoin="round"/>')
    a(f'<path d="M{b0:.1f} {y1}H{b1:.1f}V{y2}A{(b1-b0)/2:.1f} 13 0 0 1 {b0:.1f} {y2}Z" fill="{s}" stroke="{L}" stroke-width="2.8" stroke-linejoin="round"/>')
a(f'<path d="M-6 {y1}H546" stroke="{L}" stroke-width="3.4"/>')

# letrero: tabla rosa, filete doble y filigrana de rotulista
a(f'<rect x="9" y="8" width="522" height="107" rx="13" fill="{L}"/><rect x="13" y="12" width="514" height="96" rx="10" fill="#E5397F"/>')
a('<path d="M13 88V98A10 10 0 0 0 23 108H517A10 10 0 0 0 527 98V88Q270 104 13 88Z" fill="#C62A6D"/>')
a('<rect x="19" y="18" width="502" height="84" rx="7" fill="none" stroke="#FFD23F" stroke-width="2.6"/>')
def filigrana(sx):
    t = f'translate({270 + sx*0} 0) scale({sx} 1)'
    d = 'M-112 31C-136 22 -150 42 -134 44C-124 45 -124 33 -133 35M-112 31C-150 30 -166 20 -190 31C-206 39 -192 49 -186 40M-150 33C-158 42 -170 44 -176 37'
    a(f'<g transform="{t}" fill="none" stroke-linecap="round"><path d="{d}" stroke="{L}" stroke-width="5.4"/><path d="{d}" stroke="#FFD23F" stroke-width="2.6"/></g>')
    a(f'<g transform="{t}"><polygon points="{hexa(-213, 32, 6.4)}" fill="#2EE6C5" stroke="{L}" stroke-width="2.2"/></g>')
filigrana(1); filigrana(-1)
a('</svg>')
(SALIDA / 'puesto.svg').write_text('\n'.join(o))
