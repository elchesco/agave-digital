"""Dibuja src/vapor/ciudad.svg: cielo de hexágonos, sol rayado, Guadalajara en silueta, agaves y cuadrícula.
Correr: python3 scripts/personajes/vapor.py"""
import math, pathlib, random
random.seed(4)
L = '#180E22'
SALIDA = pathlib.Path(__file__).resolve().parents[2] / 'src/vapor'
SALIDA.mkdir(exist_ok=True)
CX, CY, HORIZONTE = 270, 208, 378

def hexa(cx, cy, r):
    return ' '.join(f'{cx+r*math.cos(math.pi/3*i-math.pi/2):.1f},{cy+r*math.sin(math.pi/3*i-math.pi/2):.1f}' for i in range(6))

o = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 675" width="1080" height="1350">', '<rect width="540" height="675" fill="#1A0B45"/>']
a = o.append
for r, c in [(372, '#260F58'), (318, '#38156D'), (268, '#521C82'), (222, '#742692')]:
    a(f'<polygon points="{hexa(CX, CY, r)}" fill="{c}"/>')
for _ in range(70):
    x, y = random.uniform(8, 532), random.uniform(34, 300)
    if math.hypot(x - CX, y - CY) < 205: continue
    a(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{random.choice([.8, 1, 1.5])}" fill="#FFE9F6"/>')
for x, y, s in [(46, 74, 9), (500, 180, 8), (32, 214, 6), (388, 46, 7)]:
    a(f'<path d="M{x} {y-s}Q{x} {y} {x+s} {y}Q{x} {y} {x} {y+s}Q{x} {y} {x-s} {y}Q{x} {y} {x} {y-s}Z" fill="#7FF0F2"/>')

# sol: franjas planas, con cortes cada vez más anchos hacia abajo
RS = 166
a(f'<clipPath id="s"><circle cx="{CX}" cy="{CY}" r="{RS}"/></clipPath><circle cx="{CX}" cy="{CY}" r="{RS+4}" fill="{L}"/><g clip-path="url(#s)">')
tonos = ['#FFE25A', '#FFD24A', '#FFBC45', '#FFA04C', '#FF8159', '#FF6069', '#FF447F', '#F23392']
for i, c in enumerate(tonos):
    a(f'<rect x="90" y="{CY-RS+i*2*RS/8:.1f}" width="360" height="{2*RS/8+1:.1f}" fill="{c}"/>')
for i in range(6):
    a(f'<rect x="90" y="{CY+18+i*26}" width="360" height="{3.5+i*2.2:.1f}" fill="#742692"/>')
a('</g>')

# silueta de Guadalajara
def lejos(d, f='#3A1470'):
    a(f'<path d="{d}" fill="{f}" stroke="{L}" stroke-width="2.4" stroke-linejoin="round"/>')
H = HORIZONTE + 4
lejos(f'M-6 {H}V322H18V300H44V{H}Z'); lejos(f'M104 {H}V334H132V{H}Z')
for x in (52, 84):  # torres de la Catedral
    lejos(f'M{x-11} {H}V316H{x+11}V{H}Z', '#4A1A85'); lejos(f'M{x-12} 316L{x} 268L{x+12} 316Z', '#FF9F3F')
    a(f'<path d="M{x} 268V258M{x-3.5} 262H{x+3.5}" stroke="{L}" stroke-width="2.4"/><path d="M{x-4} {H-6}V344A4 4 0 0 1 {x+4} 344V{H-6}Z" fill="#FFD24A"/>')
lejos(f'M390 {H}V330H414V{H}Z'); lejos(f'M506 {H}V306H520V292H546V{H}Z')
# puente atirantado
a(f'<path d="M462 {H}V262" stroke="{L}" stroke-width="9"/><path d="M462 {H}V264" stroke="#FF9F3F" stroke-width="4.4"/>')
for i in range(6):
    a(f'<path d="M462 {272+i*9}L{410+i*8} 356M462 {272+i*9}L{514-i*8} 356" stroke="#7FF0F2" stroke-width="1.5"/>')
a(f'<path d="M392 357H546" stroke="{L}" stroke-width="9"/><path d="M394 357H546" stroke="#4A1A85" stroke-width="4"/>')
for x0, y0, w, n in [(0, 306, 40, 7), (106, 340, 24, 4), (392, 336, 20, 4), (522, 298, 18, 8)]:
    for i in range(n):
        for j in range(int(w // 8)):
            if random.random() < .5: a(f'<rect x="{x0+3+j*8}" y="{y0+i*9}" width="3.4" height="4.6" fill="#FF7BB8"/>')

# cuadrícula
a(f'<rect y="{HORIZONTE}" width="540" height="{675-HORIZONTE}" fill="#1E0B4B"/>')
for i in range(-16, 17):
    a(f'<path d="M{CX+i*17} {HORIZONTE}L{CX+i*104} 675" stroke="#2FB9D6" stroke-width="1.8"/>')
y, d = HORIZONTE, 6
while y < 640:
    a(f'<path d="M0 {y:.1f}H540" stroke="#2FB9D6" stroke-width="{min(2.6, 1.2+d*.03):.1f}"/>'); y += d; d *= 1.34
a(f'<path d="M0 {HORIZONTE}H540" stroke="#FF5FA8" stroke-width="3.4"/>')
# resplandor de la glorieta sobre el piso
for rx, op in [(200, .22), (150, .30), (96, .45)]:
    a(f'<ellipse cx="{CX}" cy="440" rx="{rx}" ry="{rx*.13:.1f}" fill="#43F2F2" opacity="{op}"/>')

# agaves en lugar de palmeras
def agave(x, y, s):
    for k in sorted(range(-5, 6), key=lambda v: -abs(v)):
        an = k * .27; l = s * (74 - 4.2 * abs(k)); w = s * 9.5
        px, py = math.cos(an), math.sin(an); tx, ty = x + l * math.sin(an), y - l * math.cos(an); mx, my = x + l * .42 * math.sin(an), y - l * .42 * math.cos(an)
        a(f'<path d="M{x-w*.6*px:.1f} {y-w*.6*py:.1f}Q{mx-w*1.5*px:.1f} {my-w*1.5*py:.1f} {tx:.1f} {ty:.1f}Q{mx+w*1.5*px:.1f} {my+w*1.5*py:.1f} {x+w*.6*px:.1f} {y+w*.6*py:.1f}Z" fill="{["#178F8C", "#1FB0A4"][k % 2]}" stroke="{L}" stroke-width="2.6" stroke-linejoin="round"/>')
        a(f'<circle cx="{tx:.1f}" cy="{ty:.1f}" r="{2.1*s:.1f}" fill="#FF5FA8"/>')
agave(34, 436, 1.0); agave(508, 436, 1.0)
a('</svg>')
(SALIDA / 'ciudad.svg').write_text('\n'.join(o))
