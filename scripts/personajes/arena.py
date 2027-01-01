"""Dibuja src/lucha/arena.svg: Guadalajara del futuro, con los hexágonos de la base como cielo.
Correr: python3 scripts/personajes/arena.py"""
import math, pathlib, random
random.seed(7); L='#180E22'; o=[]
def hexa(cx,cy,r): return ' '.join(f'{cx+r*math.cos(math.pi/3*i-math.pi/2):.1f},{cy+r*math.sin(math.pi/3*i-math.pi/2):.1f}' for i in range(6))
a=o.append
a('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 675" width="1080" height="1350">')
a('<rect width="540" height="675" fill="#2A1254"/>')
for r,c in [(520,'#331763'),(440,'#431B74'),(366,'#5A2183'),(298,'#7A2A8C'),(236,'#A23A8D'),(180,'#D05382'),(130,'#F07F66')]:
    a(f'<polygon points="{hexa(270,250,r)}" fill="{c}"/>')
for _ in range(46):
    x,y=random.uniform(6,534),random.uniform(6,260)
    if math.hypot(x-270,y-250)<215: continue
    r=random.choice([.8,1,1.5]); a(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="#FFE9B8"/>')
# planeta
a(f'<g transform="translate(96 156) rotate(-18) scale(.82)"><circle r="21" fill="#F2A65A" stroke="{L}" stroke-width="2.4"/><path d="M-20 5A21 21 0 0 0 20 6Q0 14-20 5Z" fill="#C9683F"/><path d="M-19 -8Q-36 0-34 5C-30 13 30 4 35 -6Q36 -11 19 -9" fill="none" stroke="{L}" stroke-width="7" stroke-linecap="round"/><path d="M-19 -8Q-36 0-34 5C-30 13 30 4 35 -6Q36 -11 19 -9" fill="none" stroke="#FFE1A0" stroke-width="3" stroke-linecap="round"/></g>')
def win(x,y,w,h,c,p=.55,dx=7,dy=9):
    s=''
    yy=y
    while yy<y+h-4:
        xx=x
        while xx<x+w-2:
            if random.random()<p: s+=f'<rect x="{xx:.1f}" y="{yy:.1f}" width="3" height="4.4" rx=".8"/>'
            xx+=dx
        yy+=dy
    a(f'<g fill="{c}">{s}</g>')
# plano lejano
F='#6A2B86'; FL='#4D1E6C'
def lejos(d): a(f'<path d="{d}" fill="{F}" stroke="{FL}" stroke-width="2" stroke-linejoin="round"/>')
lejos('M0 470V318H22V300Q34 284 46 300V470Z'); lejos('M46 470V346H84V470Z'); lejos('M92 470V292L100 270V244H104V270L112 292V470Z')
lejos('M84 300Q102 288 120 300Q102 312 84 300Z')
lejos('M424 470V300H430V282Q446 262 462 282V300H468V470Z'); lejos('M446 268V240'); lejos('M476 470V334H512V470Z'); lejos('M508 470V306Q526 288 544 306V470Z')
win(4,326,38,120,'#F5A45E',.35); win(428,308,38,130,'#F5A45E',.35); win(480,342,30,110,'#F5A45E',.35); win(512,316,26,110,'#F5A45E',.35)
# tubo de transporte
a(f'<path d="M-10 372C60 340 120 392 200 372S360 350 420 376S520 350 560 362" fill="none" stroke="{L}" stroke-width="13"/><path d="M-10 372C60 340 120 392 200 372S360 350 420 376S520 350 560 362" fill="none" stroke="#3FB7AE" stroke-width="8.6"/><path d="M-10 370C60 338 120 390 200 370S360 348 420 374S520 348 560 360" fill="none" stroke="#A6EBDD" stroke-width="2"/>')
# plano cercano: Catedral, puente atirantado, Arcos, Minerva
C='#3A1A63'; S=f'fill="{C}" stroke="{L}" stroke-width="2.4" stroke-linejoin="round"'
def cerca(d,f=None): a(f'<path d="{d}" '+(S if not f else S.replace(C,f))+'/>')
a('<g transform="translate(-4 -92)">')
for x in (24,76): # torres de la Catedral con sus conos amarillos
    cerca(f'M{x-15} 480V392H{x+15}V480Z'); cerca(f'M{x-18} 392H{x+18}V385H{x-18}Z'); cerca(f'M{x-12} 385V364H{x+12}V385Z'); cerca(f'M{x-15} 364H{x+15}L{x} 300Z','#F7B733')
    cerca(f'M{x} 300L{x+15} 364H{x+4}Z','#D98A22'); a(f'<path d="M{x} 300V288M{x-4} 293H{x+4}" stroke="{L}" stroke-width="2.6"/>')
    a(f'<path d="M{x-5} 383V374A5 5 0 0 1 {x+5} 374V383Z" fill="#FFD77A"/><path d="M{x-5} 420V408A5 5 0 0 1 {x+5} 408V420Z" fill="#FFD77A"/>')
a('</g>')
# puente Matute Remus
a('<g transform="translate(92 -112)">')
cerca('M404 480L424 340L430 340L438 480Z','#4A2278'); a(f'<g stroke="{L}" stroke-width="1.5">'+''.join(f'<path d="M427 {348+i*9}L{446+i*17} 462"/><path d="M427 {348+i*9}L{408-i*13} 462"/>' for i in range(7))+'</g>'); cerca('M300 462H560V472H300Z','#4A2278'); a('</g>')
# nave
def nave(x,y,s,c,c2,f=1):
    a(f'<g transform="translate({x} {y}) scale({s*f} {s})"><path d="M-26 3Q-30 12-46 9Q-36 5-46 0Q-34 0-26 3Z" fill="#FFD23F" stroke="{L}" stroke-width="2"/><path d="M-9 -3Q-6 -15 6 -15Q17 -15 20 -2Z" fill="#A6EBDD" stroke="{L}" stroke-width="2.4"/><path d="M-27 2Q-26 -5-12 -4H22Q36 -2 37 4Q34 12 18 12H-16Q-27 11-27 2Z" fill="{c}" stroke="{L}" stroke-width="2.6"/><path d="M-26 5H37Q33 12 18 12H-16Q-25 11-26 5Z" fill="{c2}"/><circle cx="31" cy="2" r="2.4" fill="#FFF1CF"/></g>')
nave(447,164,.62,'#F28A1E','#C4601A',-1)
# ring: esquineros y cuerdas con las cuatro tintas
a(f'<rect y="470" width="540" height="205" fill="#201036"/>')
for r in range(60,420,26): a(f'<polygon points="{hexa(270,585,r)}" fill="none" stroke="#2D1749" stroke-width="5" clip-path="url(#piso)"/>')
a('<clipPath id="piso"><rect y="470" width="540" height="205"/></clipPath></svg>')
(pathlib.Path(__file__).resolve().parents[2] / 'src/lucha/arena.svg').open('w').write('\n'.join(o))
