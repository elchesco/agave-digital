"""Genera stories/<grupo>/<Componente>.stories.jsx (CSF3) a partir de los README del sistema.
Correr: python3 scripts/gen-stories.py  (lee docs/components/*.md)"""
import json, pathlib, re

R = pathlib.Path(__file__).resolve().parent.parent
DOCS = R / 'docs/components'
LOGO = 'assets/logos/ug-jalisco.png'
FONDO = 'assets/fotos/fondo-gdl-agave.jpg'
TAL = 'assets/motivos/talavera-pixel.svg'
TINTS4 = ['naranja', 'rosa', 'jacaranda', 'agave']
TONO5 = ['rosa', 'naranja', 'agave', 'jacaranda', 'cantera']
EV_POSADA = {'gancho': '¡Es hoy!', 'dia': '12', 'mes': 'DIC', 'nombre': 'Posada del UG', 'titulo': 'Charla: serverless en producción',
             'fecha': 'Sáb 12 dic', 'hora': '6:00 PM', 'lugar': 'Por confirmar'}

def sel(opts, desc=None):
    d = {'control': 'select' if len(opts) > 3 else 'inline-radio', 'options': opts}
    if desc: d['description'] = desc
    return d
def num(mn, mx, step=1, desc=None):
    d = {'control': {'type': 'range', 'min': mn, 'max': mx, 'step': step}}
    if desc: d['description'] = desc
    return d
def txt(desc=None): return {'control': 'text', **({'description': desc} if desc else {})}
def boo(desc=None): return {'control': 'boolean', **({'description': desc} if desc else {})}
def obj(desc=None): return {'control': 'object', **({'description': desc} if desc else {})}
HIDE = {'className': {'table': {'disable': True}}, 'style': {'table': {'disable': True}}}

EVENTO_ARG = {'evento': obj('Datos del meetup. Lo que no pongas sale de EVENTO (el ejemplo).'),
              'escala': num(0.3, 2, 0.05, '1 = 540×675, que se exporta a 1080×1350'),
              'logo': txt('URL del logo del UG'), 'barra': boo('Barra de cuatro tintas abajo')}

# grupo, componente, args, argTypes, historias {nombre: (args, render|None)}, layout, decorador
C = [
 ('Base', 'Hexacinetico', {'width': 480, 'height': 420, 'paso': 14, 'grosor': 5, 'hueco': 70},
  {'width': num(120, 1080, 10), 'height': num(120, 1350, 10), 'paso': num(6, 40), 'grosor': num(1, 16), 'hueco': num(0, 300),
   'cx': num(0, 1080, 10), 'cy': num(0, 1350, 10), 'tonos': {'control': 'check', 'options': TINTS4}},
  {'Con fecha': ({}, "(args) => <Hexacinetico {...args}><TituloCinetico size={64} style={{ color: 'var(--naranja)' }}>5</TituloCinetico></Hexacinetico>"),
   'Esquina': ({'cx': 0, 'cy': 420, 'paso': 10, 'grosor': 4, 'tonos': ['rosa', 'agave']}, None)}, 'centered', None, ['TituloCinetico']),
 ('Base', 'TituloCinetico', {'children': '¡ES MAÑANA!', 'size': 84}, {'children': txt('El gancho o la fecha, en mayúsculas'), 'size': num(24, 200)},
  {'Gancho': ({}, None), 'Fecha': ({'children': 'JUE 5 NOV · 7:00 PM', 'size': 40, 'style': {'color': 'var(--naranja)'}}, None)}, 'centered', None, []),
 ('Base', 'FirmaUG', {'logo': LOGO, 'extra': 'Meetup de Halloween'}, {'logo': txt(), 'extra': txt('Nombre del evento o fecha')},
  {'Firma': ({}, None)}, 'padded', "(Story) => <div style={{ width: 900 }}><Story /></div>", []),
 ('Base', 'CartelCinetico', {'escala': 0.75, 'logo': LOGO}, EVENTO_ARG,
  {'Halloween': ({}, None), 'Otro evento': ({'evento': EV_POSADA}, None)}, 'centered', None, []),
 ('Ediciones', 'CartelLucha', {'escala': 0.75, 'logo': LOGO, 'rival': 'LOS BUGS', 'lema': 'A 2 DE 3 CAÍDAS SIN LÍMITE DE DEPLOYS', 'funcion': 'FUNCIÓN ESTELAR'},
  {**EVENTO_ARG, 'rival': txt(), 'lema': txt(), 'funcion': txt()},
  {'Función estelar': ({}, None), 'Contra el legacy': ({'rival': 'EL LEGACY', 'lema': 'MANO A MANO POR LA MIGRACIÓN A LA NUBE', 'funcion': 'GRAN FUNCIÓN',
    'evento': {'speakers': [{'nombre': 'Axel Espinosa', 'alias': 'El Agente', 'tema': 'Workshop · Strands SDK', 'luchador': {'tono': 'naranja', 'motivo': 'hexagono'}},
                            {'nombre': 'Guillermo Galván', 'alias': 'El Arquitecto', 'tema': 'Charla · Bedrock AgentCore', 'luchador': {'tono': 'agave', 'motivo': 'calavera'}}]}}, None),
   'Mano a mano': ({'funcion': 'MANO A MANO', 'rival': 'LA FACTURA DE AWS', 'lema': 'SIN LÍMITE DE TIEMPO, CON LÍMITE DE PRESUPUESTO',
    'evento': {'speakers': [{'nombre': 'Nombre Apellido', 'alias': 'La Optimizadora', 'tema': 'Charla · Costos en la nube', 'luchador': {'tono': 'agave', 'motivo': 'circuito', 'cuerpo': 'agil', 'piel': 'morena', 'trenza': True}}]}}, None)}, 'centered', None, []),
 ('Ediciones', 'Mascara', {'tono': 'rosa', 'motivo': 'circuito', 'piel': 'media', 'size': 150},
  {'tono': sel(['rosa', 'jacaranda', 'agave', 'naranja']), 'motivo': sel(['circuito', 'hexagono', 'calavera']), 'piel': sel(['clara', 'media', 'morena', 'oscura']), 'size': num(60, 300), 'nombre': txt('Para el texto alternativo')},
  {'Circuito': ({}, None), 'Hexágono': ({'tono': 'jacaranda', 'motivo': 'hexagono'}, None), 'Calavera': ({'tono': 'agave', 'motivo': 'calavera'}, None)},
  'centered', "(Story) => <div style={{ background: '#5a2183', padding: 32, borderRadius: 12 }}><Story /></div>", []),
 ('Ediciones', 'CartelSonidero', {'escala': 0.75, 'logo': LOGO, 'titular': 'GRAN MEETUP'}, {**EVENTO_ARG, 'titular': txt('El primer renglón del título')},
  {'Gran meetup': ({}, None), 'Posada': ({'titular': 'GRAN BAILE', 'evento': EV_POSADA}, None)}, 'centered', None, []),
 ('Ediciones', 'VentanaMessenger', {'escala': 0.75, 'logo': LOGO, 'pregunta': '¿y hay pizza o q?'}, {**EVENTO_ARG, 'pregunta': txt('Lo que "tú dices"'), 'mensajes': obj('Reemplaza la conversación')},
  {'Conversación': ({}, None)}, 'centered', None, []),
 ('Ediciones', 'Reproductor', {'escala': 0.75, 'logo': LOGO, 'actual': 3}, {**EVENTO_ARG, 'actual': num(0, 6, 1, 'Canción que suena')}, {'Agenda': ({}, None)}, 'centered', None, []),
 ('Ediciones', 'CartelVapor', {'escala': 0.75, 'logo': LOGO}, EVENTO_ARG, {'Minerva vaporwave': ({}, None), 'Una sola charla': ({'evento': {'nombre': 'Noche de arquitectura', 'gancho': 'Sube a la nube', 'speakers': [{'nombre': 'Axel Espinosa', 'tema': 'Charla · Aurora DSQL'}]}}, None)}, 'centered', None, []),
 ('Ediciones', 'Historieta', {'escala': 0.75, 'logo': LOGO, 'serie': 'LAS AVENTURAS DEL UG', 'dialogo': '¿¡Y si mañana hacemos un agente de IA?!'},
  {**EVENTO_ARG, 'serie': txt('El nombre de la historieta'), 'dialogo': txt('Lo que dice la heroína')}, {'Capítulo': ({}, None), 'Otro número': ({'serie': 'Crónicas de la nube', 'dialogo': '¡Nadie tumba producción en viernes!', 'evento': {'nombre': 'Noche de resiliencia', 'gancho': '¡Al rescate!', 'dia': '12', 'speakers': [{'nombre': 'Axel Espinosa', 'tema': 'Workshop · Multi-AZ sin drama'}]}}, None)}, 'centered', None, []),
 ('Ediciones', 'Rotulo', {'escala': 0.75, 'logo': LOGO}, {**EVENTO_ARG, 'menu': obj('Hasta 5 renglones; si no lo pones, sale de los speakers')},
  {'Menú del día': ({}, None), 'Menú a tu gusto': ({'menu': ['Retas de arquitectura', 'Café de olla', 'Kahoot con premios', 'Networking con salsa'], 'evento': {'nombre': 'Noche de retas', 'gancho': '¡Hay lugar!', 'speakers': []}}, None)}, 'centered', None, []),
 ('Muertos y lotería', 'Calavera', {'variante': 'hueso', 'glow': False, 'size': 180},
  {'variante': sel(['hueso', 'neon', 'rosa']), 'glow': boo(), 'size': num(60, 400)},
  {'Hueso': ({}, None), 'Neón': ({'variante': 'neon', 'glow': True}, None), 'Rosa': ({'variante': 'rosa'}, None)}, 'centered', None, []),
 ('Muertos y lotería', 'Cempasuchil', {'size': 88, 'rotate': 0, 'glow': True}, {'size': num(20, 240), 'rotate': num(-180, 180), 'glow': boo()},
  {'Flor': ({}, None), 'Ramo': ({}, "() => <div className=\"ag-demo\"><Cempasuchil size={88} glow /><Cempasuchil size={64} rotate={12} /><Cempasuchil size={44} rotate={30} /><Cempasuchil size={30} /></div>")},
  'centered', None, []),
 ('Muertos y lotería', 'PapelPicado', {'texto': '¡ES HOY!', 'caida': 14, 'viento': True},
  {'texto': txt('Una letra por bandera'), 'motivo': sel(['calavera', 'hexagono']), 'banderas': num(2, 12), 'caida': num(0, 40), 'viento': boo(),
   'tonos': {'control': 'check', 'options': TONO5}},
  {'Con letras': ({}, None), 'Calaveras': ({'texto': '', 'banderas': 9, 'caida': 22}, None), 'Hexágonos': ({'texto': '', 'banderas': 7, 'motivo': 'hexagono', 'tonos': ['agave', 'jacaranda']}, None)},
  'padded', None, []),
 ('Muertos y lotería', 'CartaLoteria', {'titulo': 'El Agente', 'numero': 1, 'arte': 'agave', 'tono': 'jacaranda', 'width': 220, 'rotate': 0},
  {'titulo': txt('Con artículo: EL, LA'), 'numero': txt(), 'arte': sel(['agave', 'calavera', 'minerva', 'cempasuchil']), 'tono': sel(['jacaranda', 'naranja', 'rosa', 'agave', 'noche']),
   'width': num(120, 360), 'rotate': num(-10, 10), 'src': txt('Foto (reemplaza el arte)'), 'fit': sel(['cover', 'contain'])},
  {'El Agente': ({}, None), 'La Calavera': ({'titulo': 'La Calavera', 'numero': 2, 'arte': 'calavera', 'tono': 'rosa'}, None),
   'La Minerva': ({'titulo': 'La Minerva', 'numero': 3, 'arte': 'minerva', 'tono': 'noche'}, None),
   'Con foto': ({'titulo': 'El Workshop', 'numero': 12, 'src': FONDO}, None)}, 'centered', None, []),
 ('Muertos y lotería', 'Sello', {'centro': '¡Es hoy!', 'sub': '7:00 PM', 'tono': 'naranja', 'rotate': -12, 'seed': 7, 'size': 180},
  {'centro': txt('Acepta \\n para dos líneas'), 'sub': txt(), 'anillo': txt(), 'tono': sel(['naranja', 'rosa', 'jacaranda', 'agave', 'cantera']), 'rotate': num(-30, 30),
   'seed': num(1, 40, 1, 'Cambia cómo se corre la tinta'), 'size': num(100, 320)},
  {'Es hoy': ({}, None), 'Nuevo organizador': ({'centro': 'Nuevo\norganizador', 'sub': '', 'tono': 'jacaranda', 'rotate': 8, 'seed': 11}, None),
   'Día de Muertos': ({'centro': 'Día de\nMuertos', 'sub': '2 NOV', 'tono': 'rosa', 'rotate': -4, 'seed': 3}, None)}, 'centered', None, []),
 ('Cyber', 'Minerva', {'hud': True, 'glow': True, 'size': 200}, {'hud': boo('Mira y coordenadas'), 'glow': boo(), 'size': num(80, 400), 'coords': txt()},
  {'Con HUD': ({}, None), 'Sola': ({'hud': False, 'glow': False}, None)}, 'centered', None, []),
 ('Cyber', 'TituloGlitch', {'children': '¡Es mañana!', 'size': 104}, {'children': txt(), 'size': num(32, 200)}, {'Glitch': ({}, None)}, 'centered', None, []),
 ('Cyber', 'PanelHUD', {'titulo': 'Sede', 'meta': 'Piso 21', 'tono': 'agave'}, {'titulo': txt(), 'meta': txt('Dato de máquina a la derecha'), 'tono': sel(['agave', 'rosa', 'jacaranda', 'naranja'])},
  {'Sede': ({}, "(args) => <PanelHUD {...args} style={{ width: 420 }}><div style={{ fontSize: 28, fontWeight: 800 }}>SoftServe</div><div style={{ color: 'var(--ink-muted)', fontSize: 16, marginTop: 6 }}>Av. Adolfo López Mateos Nte. 2405</div></PanelHUD>"),
   'Registro': ({'titulo': 'Registro', 'meta': '7:00 PM', 'tono': 'rosa'}, "(args) => <PanelHUD {...args} style={{ width: 420 }}><div style={{ fontSize: 28, fontWeight: 800 }}>Últimos lugares</div><div style={{ color: 'var(--ink-muted)', fontSize: 16, marginTop: 6 }}>Regístrate en Meetup.com</div></PanelHUD>")},
  'centered', None, []),
 ('Cyber', 'Visor', {'src': FONDO, 'tc': '00:03:12', 'fecha': '05.11.26', 'rec': True, 'ratio': '4 / 5', 'width': 320},
  {'src': txt(), 'tc': txt('Código de tiempo o exposición'), 'fecha': txt(), 'rec': boo(), 'ratio': sel(['4 / 5', '9 / 16', '1 / 1']), 'width': num(160, 600)},
  {'Grabando': ({}, None), 'Foto': ({'rec': False, 'tc': 'F2.8 · 1/60', 'fecha': 'GDL', 'ratio': '1 / 1'}, None)}, 'centered', None, []),
 ('Piezas', 'Button', {'children': 'Regístrate en Meetup.com', 'variant': 'primary', 'arrow': True},
  {'children': txt(), 'variant': sel(['primary', 'ghost']), 'arrow': boo('Flecha de pixeles')},
  {'Primario': ({}, None), 'Fantasma': ({'children': 'Mándanos DM', 'variant': 'ghost'}, None)}, 'centered', None, []),
 ('Piezas', 'Highlight', {'children': 'Strands SDK', 'tono': 'naranja', 'rotate': -2},
  {'children': txt(), 'tono': sel(['naranja', 'rosa', 'cantera']), 'rotate': num(-6, 6, 0.5)},
  {'En un subtítulo': ({}, "(args) => <span style={{ fontSize: 34, fontWeight: 800 }}>Agentes de IA con <Highlight {...args} /></span>"),
   'Rosa': ({'children': 'jueves', 'tono': 'rosa', 'rotate': 1.5}, "(args) => <span style={{ fontSize: 34, fontWeight: 800 }}>Nos vemos el <Highlight {...args} /></span>")},
  'centered', None, []),
 ('Piezas', 'Kicker', {'children': 'Meetup de Halloween', 'outline': False, 'trace': True}, {'children': txt(), 'outline': boo('Píldora para estados'), 'trace': boo('Traza de circuito')},
  {'Con traza': ({}, None), 'Estado': ({'children': 'Recordatorio', 'outline': True}, None)}, 'centered', None, []),
 ('Piezas', 'Polaroid', {'src': FONDO, 'caption': 'Así se vivió', 'fecha': '05 11 26', 'rotate': -5, 'width': 240, 'tape': True},
  {'src': txt(), 'caption': txt(), 'fecha': txt('Fecha de cámara de rollo'), 'rotate': num(-10, 10), 'width': num(120, 400), 'tape': boo()},
  {'Recap': ({}, None), 'Talavera': ({'src': TAL, 'caption': '¡Manos al código!', 'fecha': '', 'rotate': 4}, None)}, 'centered', None, []),
 ('Piezas', 'SpeakerCard', {'photo': FONDO, 'name': 'Nombre del speaker', 'role': 'Empresa · Rol', 'talk': 'Workshop', 'size': 96},
  {'photo': txt(), 'name': txt(), 'role': txt(), 'talk': txt('WORKSHOP, CHARLA, ORGANIZADOR'), 'size': num(56, 180)},
  {'Speaker': ({}, None), 'Compacta': ({'name': 'Otra persona', 'role': 'Organizador', 'talk': '', 'size': 72, 'photo': TAL}, None)}, 'centered', None, []),
 ('Piezas', 'Boleto', {'evento': 'Meetup de Halloween', 'titulo': 'Agentes de IA con Strands SDK', 'fecha': 'Jueves', 'hora': '7:00 PM', 'lugar': 'SoftServe · Piso 21', 'dia': '05', 'mes': 'NOV'},
  {k: txt() for k in ['evento', 'titulo', 'fecha', 'hora', 'lugar', 'dia', 'mes', 'nota']}, {'Boleto': ({}, None)}, 'padded', "(Story) => <div style={{ maxWidth: 680 }}><Story /></div>", []),
 ('Piezas', 'AgendaLinea', {'titulo': 'Agenda del 5 de noviembre', 'actual': 2, 'paradas': [
   {'hora': '7:00', 'titulo': 'Bienvenida', 'detalle': 'Código de conducta y avisos'}, {'hora': '7:15', 'titulo': 'Charla: Bedrock AgentCore', 'detalle': 'Guillermo Galván · SoftServe'},
   {'hora': '7:50', 'titulo': 'Break', 'detalle': 'Pizza, bebidas y fotos', 'tipo': 'break'}, {'hora': '8:10', 'titulo': 'Workshop: Strands SDK', 'detalle': 'Axel Espinosa · AWS'},
   {'hora': '9:15', 'titulo': 'Kahoot y concurso de disfraces', 'tipo': 'fin'}]},
  {'paradas': obj('{hora, titulo, detalle, tipo: parada | break | fin}'), 'actual': num(0, 4, 1, 'Estación en curso'), 'titulo': txt(), 'kicker': txt(), 'linea': txt('Texto del hexágono')},
  {'En vivo': ({}, None), 'Anuncio': ({'actual': None}, None)}, 'padded', None, []),
 ('Piezas', 'Contador', {'etiqueta': 'Faltan', 'valor': '03', 'unidad': 'días'}, {'valor': txt(), 'etiqueta': txt(), 'unidad': txt()},
  {'Días': ({}, None), 'Hora': ({'etiqueta': 'Empezamos a las', 'valor': '7', 'unidad': 'PM'}, None)}, 'centered', None, []),
 ('Piezas', 'Traza', {'variante': 'circuito'}, {'variante': sel(['circuito', 'senda']), 'children': txt('Etiqueta opcional')},
  {'Circuito': ({}, None), 'Con etiqueta': ({'children': 'Agenda'}, None), 'Senda de cempasúchil': ({'variante': 'senda'}, None)},
  'padded', "(Story) => <div style={{ width: 820 }}><Story /></div>", []),
]

def pascal(s):
    s = re.sub(r'[^0-9A-Za-zÁÉÍÓÚáéíóúñÑ ]', '', s)
    rep = str.maketrans('ÁÉÍÓÚáéíóúñÑ', 'AEIOUaeiounN')
    return ''.join(w[:1].upper() + w[1:] for w in s.translate(rep).split())

for group, name, args, argtypes, stories, layout, deco, extra in C:
    md = (DOCS / f'{name}.md').read_text().strip()
    md = re.sub(r'^# .*\n+', '', md)
    folder = R / 'stories' / group.lower().replace(' ', '-').replace('í', 'i')
    folder.mkdir(parents=True, exist_ok=True)
    imports = ', '.join([name] + extra)
    at = {**argtypes, **HIDE}
    out = ["import React from 'react';", f"import {{ {imports} }} from '../../src/index.js';", '',
           f"/** {md.splitlines()[0]} */",
           'export default {',
           f"  title: {json.dumps(group + '/' + name, ensure_ascii=False)},",
           f"  id: {json.dumps((group + '-' + name).lower().replace(' ', '-').translate(str.maketrans('áéíóú', 'aeiou')))},",
           f'  component: {name},',
           f"  parameters: {{ layout: '{layout}', docs: {{ description: {{ component: {json.dumps(md, ensure_ascii=False)} }} }} }},",
           f'  args: {json.dumps(args, ensure_ascii=False)},',
           f'  argTypes: {json.dumps(at, ensure_ascii=False)},']
    if deco: out.append(f'  decorators: [{deco}],')
    out += ['};', '']
    for sname, (sargs, render) in stories.items():
        parts = [f"name: {json.dumps(sname, ensure_ascii=False)}"]
        if sargs: parts.append(f'args: {json.dumps(sargs, ensure_ascii=False)}')
        if render: parts.append(f'render: {render}')
        ident = pascal(sname)
        if ident in [name] + extra: ident += 'Ejemplo'
        out.append(f"export const {ident} = {{ {', '.join(parts)} }};")
    (folder / f'{name}.stories.jsx').write_text('\n'.join(out) + '\n')
print(len(C), 'componentes')
