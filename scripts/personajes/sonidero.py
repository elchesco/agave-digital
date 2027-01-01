"""Dibuja src/sonidero/plaza.svg (fondo) y src/sonidero/publico.svg (siluetas al frente).
Correr: python3 scripts/personajes/sonidero.py"""
import math, pathlib, random
random.seed(11)
L = '#180E22'
SALIDA = pathlib.Path(__file__).resolve().parents[2] / 'src/sonidero'
SALIDA.mkdir(exist_ok=True)

def hexa(cx, cy, r):
    return ' '.join(f'{cx+r*math.cos(math.pi/3*i-math.pi/2):.1f},{cy+r*math.sin(math.pi/3*i-math.pi/2):.1f}' for i in range(6))

o = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 675" width="1080" height="1350">', '<rect width="540" height="675" fill="#07283B"/>']
a = o.append
for r, c in [(470, '#093247'), (390, '#0B3E55'), (312, '#0E4D66'), (240, '#126078'), (176, '#17788B'), (120, '#1F96A0')]:
    a(f'<polygon points="{hexa(270, 292, r)}" fill="{c}"/>')
# haces de luz desde las esquinas
for x, t in [(-20, (60, 190)), (-20, (250, 400)), (560, (480, 350)), (560, (290, 140))]:
    a(f'<polygon points="{x},0 {t[0]},520 {t[1]},520" fill="#C9FFF2" opacity=".10"/>')
# series de focos
def serie(x0, y0, x1, y1, cae, n):
    pts = []
    for i in range(n + 1):
        k = i / n
        pts.append((x0 + (x1 - x0) * k, y0 + (y1 - y0) * k + cae * 4 * k * (1 - k)))
    a('<path d="M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in pts) + f'" fill="none" stroke="{L}" stroke-width="2.4"/>')
    for i, (x, y) in enumerate(pts[1:-1]):
        c = ['#FFD23F', '#FF4FA0', '#2EE6C5', '#FF9900'][i % 4]
        a(f'<rect x="{x-2.4:.1f}" y="{y-1:.1f}" width="4.8" height="5" fill="{L}"/><circle cx="{x:.1f}" cy="{y+8.5:.1f}" r="5" fill="{c}" stroke="{L}" stroke-width="2.2"/>')
serie(-8, 168, 262, 150, 34, 12)
serie(278, 150, 548, 168, 34, 12)
# piso de la plaza
a(f'<rect y="470" width="540" height="205" fill="#061E2E"/>')
a('<clipPath id="p"><rect y="470" width="540" height="205"/></clipPath>')
for r in range(70, 460, 28):
    a(f'<polygon points="{hexa(270, 590, r)}" fill="none" stroke="#0A2C40" stroke-width="5" clip-path="url(#p)"/>')
a('</svg>')
(SALIDA / 'plaza.svg').write_text('\n'.join(o))

# público: cabezas, puños, celulares y manos en alto
o = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 90" width="1080" height="180">']
a = o.append
F1, F2 = '#14506A', '#0A3044'
def persona(x, y, s, f, tipo):
    brazo = {0: '', 1: f'M{x+13*s} {y+20*s}L{x+21*s} {y-16*s}', 2: f'M{x-13*s} {y+20*s}L{x-20*s} {y-14*s}M{x+13*s} {y+20*s}L{x+20*s} {y-18*s}', 3: f'M{x-13*s} {y+20*s}L{x-17*s} {y-18*s}'}[tipo]
    if brazo:
        a(f'<path d="{brazo}" stroke="{L}" stroke-width="{11.5*s}" stroke-linecap="round" fill="none"/><path d="{brazo}" stroke="{f}" stroke-width="{7.5*s}" stroke-linecap="round" fill="none"/>')
    if tipo == 3:
        a(f'<rect x="{x-24*s}" y="{y-34*s}" width="{13*s}" height="{20*s}" rx="2.4" fill="#A6EBDD" stroke="{L}" stroke-width="2.2"/>')
    pelo = random.choice(['', 'gorra', 'chongo', 'penacho'])
    if pelo == 'chongo': a(f'<circle cx="{x}" cy="{y-15*s}" r="{6*s}" fill="{f}" stroke="{L}" stroke-width="2.4"/>')
    if pelo == 'penacho': a(f'<path d="M{x-9*s} {y-8*s}L{x-7*s} {y-19*s}L{x-2*s} {y-12*s}L{x+1*s} {y-22*s}L{x+4*s} {y-12*s}L{x+9*s} {y-18*s}L{x+9*s} {y-7*s}Z" fill="{f}" stroke="{L}" stroke-width="2.4" stroke-linejoin="round"/>')
    a(f'<path d="M{x-24*s} {y+70*s}V{y+32*s}Q{x-22*s} {y+15*s} {x-6*s} {y+14*s}H{x+6*s}Q{x+22*s} {y+15*s} {x+24*s} {y+32*s}V{y+70*s}Z" fill="{f}" stroke="{L}" stroke-width="2.4"/><ellipse cx="{x}" cy="{y}" rx="{11.5*s}" ry="{13.5*s}" fill="{f}" stroke="{L}" stroke-width="2.4"/>')
    if pelo == 'gorra': a(f'<path d="M{x-12*s} {y-3*s}Q{x-12*s} {y-15*s} {x} {y-15*s}Q{x+12*s} {y-15*s} {x+12*s} {y-3*s}H{x+20*s}V{y+1*s}H{x-12*s}Z" fill="{f}" stroke="{L}" stroke-width="2.4" stroke-linejoin="round"/>')
for i, x in enumerate(range(20, 560, 84)): persona(x + random.uniform(-5, 5), 44 + random.uniform(-4, 4), .86, F1, [1, 0, 3, 2, 0, 1, 2, 0, 3, 1, 0, 2][i % 12])
for i, x in enumerate(range(-12, 570, 53)): persona(x + random.uniform(-5, 5), 62 + random.uniform(-4, 3), 1.0, F2, [2, 0, 1, 0, 0, 3, 0, 1, 0, 2, 0][i % 11])
a('</svg>')
(SALIDA / 'publico.svg').write_text('\n'.join(o))
