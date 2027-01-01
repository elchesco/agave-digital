/**
 * Agave Digital · AWS User Group Jalisco
 * Componentes de React del sistema de diseño (base cinética + ediciones).
 * Escritos con React.createElement (sin JSX), igual que en el sistema de diseño original.
 */
import React from 'react';
import { ARENA, BICHO, luchador, mascara } from './lucha/index.js';
import { PLAZA, PUBLICO, DJ, BAFLE } from './sonidero/index.js';
import { PUESTO, PULPO } from './rotulo/index.js';
import { CIUDAD, MINERVA } from './vapor/index.js';
import { PAGINA, MARCOS, HEROINA, RETRATO, SERVIDOR } from './historieta/index.js';
import { ESCRITORIO, TOCADA } from './pantallas/index.js';
  var R = React, h = R.createElement;
  var uid = 0;
  function useUid(prefix) { var r = R.useRef(null); if (r.current === null) r.current = (prefix || 'ag') + (++uid); return r.current; }
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
  function omit(p, keys) { var o = {}; for (var k in p) if (keys.indexOf(k) < 0) o[k] = p[k]; return o; }
  var TONOS = ['rosa', 'naranja', 'agave', 'jacaranda', 'cantera'];

  /* ---------- piezas internas ---------- */
  // Flecha de pixeles de talavera (5 cuadros en chevrón).
  function PixelArrow() {
    var px = [[0, 0], [4, 4], [8, 8], [4, 12], [0, 16]];
    return h('svg', { className: 'ag-px-arrow', width: 12, height: 20, viewBox: '0 0 12 20', 'aria-hidden': true },
      px.map(function (q, i) { return h('rect', { key: i, x: q[0], y: q[1], width: 4, height: 4 }); }));
  }
  // Traza de circuito con pad: entra desde la izquierda, sube en 45° y termina en un pad.
  function TraceGlyph() {
    return h('svg', { className: 'ag-trace', width: 34, height: 14, viewBox: '0 0 34 14', 'aria-hidden': true },
      h('path', { d: 'M0 11H12L18 4H27', fill: 'none', stroke: 'currentColor', strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round' }),
      h('circle', { cx: 29.5, cy: 4, r: 3.5, fill: 'currentColor' }));
  }
  // El agave circuito: hojas como trazas que nacen de una base y terminan en pads.
  function AgaveGlyph(p) {
    var leaves = ['M120 186V40', 'M120 186L72 70V46', 'M120 186L168 70V46', 'M120 186L36 104H20', 'M120 186L204 104H220', 'M120 186L58 150H34', 'M120 186L182 150H206'];
    var pads = [[120, 36], [72, 42], [168, 42], [16, 104], [224, 104], [30, 150], [210, 150]];
    return h('svg', { className: cx('ag-agave', p && p.className), viewBox: '0 0 240 200', 'aria-hidden': true, style: p && p.style },
      h('g', { fill: 'none', stroke: 'currentColor', strokeWidth: 7, strokeLinecap: 'round', strokeLinejoin: 'round' },
        leaves.map(function (d, i) { return h('path', { key: i, d: d }); }),
        h('path', { d: 'M16 186H224' })),
      h('g', { className: 'ag-pad' }, pads.map(function (q, i) { return h('circle', { key: i, cx: q[0], cy: q[1], r: 10 }); })));
  }
  function hexPts(cx0, cy0, r) {
    var o = [];
    for (var i = 0; i < 6; i++) { var a = Math.PI / 3 * i - Math.PI / 2; o.push((cx0 + r * Math.cos(a)).toFixed(1) + ',' + (cy0 + r * Math.sin(a)).toFixed(1)); }
    return o.join(' ');
  }
  function ring(n, rad, r, cx0, cy0, off, cls) {
    var o = [];
    for (var i = 0; i < n; i++) { var a = 2 * Math.PI * i / n + (off || 0); o.push(h('circle', { key: cls + i, className: cls, cx: (cx0 + rad * Math.cos(a)).toFixed(1), cy: (cy0 + rad * Math.sin(a)).toFixed(1), r: r })); }
    return o;
  }
  // Calavera de azúcar cibernética: ojos hexagonales del UG con cempasúchil, agave circuito en la frente, la boca es un chip.
  function CalaveraGlyph(p) {
    var v = (p && p.variante) || 'hueso';
    var cheek = function (x, y) { return [[x - 3, y - 9], [x - 9, y - 3], [x - 3, y - 3], [x + 3, y - 3], [x - 3, y + 3]].map(function (q, i) { return h('rect', { key: 'c' + x + i, className: 'ag-cal-cheek', x: q[0], y: q[1], width: 6, height: 6 }); }); };
    var pins = [];
    for (var i = 0; i < 7; i++) { pins.push(h('rect', { key: 't' + i, className: 'ag-cal-pin', x: 69 + i * 9.6, y: 170, width: 4, height: 6 })); pins.push(h('rect', { key: 'b' + i, className: 'ag-cal-pin', x: 69 + i * 9.6, y: 192, width: 4, height: 6 })); }
    return h('svg', { className: cx('ag-cal', 'ag-cal-' + v, p && p.className), viewBox: '0 0 200 214', 'aria-hidden': true, style: p && p.style },
      h('path', { className: 'ag-cal-base', d: 'M100 10C152 10 188 46 188 98C188 130 176 148 162 158L158 184C157 196 149 204 137 204H63C51 204 43 196 42 184L38 158C24 148 12 130 12 98C12 46 48 10 100 10Z' }),
      h('g', { className: 'ag-cal-circ' }, ['M100 80V34', 'M100 80L80 54V40', 'M100 80L120 54V40', 'M100 80L64 64H54', 'M100 80L136 64H146'].map(function (d, i) { return h('path', { key: i, d: d }); })),
      [[100, 30], [80, 36], [120, 36], [50, 64], [150, 64]].map(function (q, i) { return h('circle', { key: 'p' + i, className: 'ag-cal-pad', cx: q[0], cy: q[1], r: 5 }); }),
      [64, 136].map(function (x) {
        return h('g', { key: 'e' + x }, h('polygon', { className: 'ag-cal-socket', points: hexPts(x, 112, 28) }), ring(8, 16, 6, x, 112, 0, 'ag-cal-petal'), h('circle', { className: 'ag-cal-eye', cx: x, cy: 112, r: 7 }));
      }),
      h('path', { className: 'ag-cal-socket', d: 'M100 164L89 150C85 143 94 137 100 144C106 137 115 143 111 150Z' }),
      cheek(46, 154), cheek(160, 154),
      h('rect', { className: 'ag-cal-socket', x: 64, y: 176, width: 72, height: 16, rx: 2 }),
      pins);
  }
  // La Minerva en alambre de circuito: la diosa con lanza y escudo hexagonal, el pedestal y la fuente de la glorieta.
  function MinervaGlyph(p) {
    var hud = p && p.hud;
    var pads = [[88, 70], [112, 70], [80, 142], [120, 142], [66, 142], [134, 142], [62, 210], [138, 210], [54, 226], [146, 226], [100, 61], [126, 86], [80, 98]];
    return h('svg', { className: cx('ag-min', p && p.className), viewBox: '0 0 200 304', 'aria-hidden': true, style: p && p.style },
      h('g', { className: 'ag-min-agua' },
        h('ellipse', { cx: 100, cy: 262, rx: 90, ry: 16 }),
        ['M58 240Q34 206 16 258', 'M142 240Q166 206 184 258', 'M60 232Q50 190 36 252', 'M140 232Q150 190 164 252'].map(function (d, i) { return h('path', { key: i, d: d }); })),
      h('g', { className: 'ag-min-ped' },
        h('path', { d: 'M66 142H134V150H66Z' }), h('path', { d: 'M74 150H126V210H74Z' }), h('path', { d: 'M86 176H114' }),
        h('path', { d: 'M62 210H138V226H62Z' }), h('path', { d: 'M54 226H146V244H54Z' })),
      h('g', { className: 'ag-min-fig' },
        h('circle', { cx: 100, cy: 52, r: 9 }), h('path', { d: 'M90 47Q98 26 113 44' }), h('path', { d: 'M100 61V70' }),
        h('path', { d: 'M88 70H112L120 142H80Z' }), h('path', { d: 'M96 76L92 142M104 76L108 142' }),
        h('path', { d: 'M112 72L126 86L128 78' }), h('path', { d: 'M88 72L80 98' }),
        h('path', { d: 'M128 16V142' }),
        h('circle', { cx: 76, cy: 112, r: 17 }), h('polygon', { points: hexPts(76, 112, 9) })),
      h('polygon', { className: 'ag-min-tip', points: '128,4 134,18 122,18' }),
      pads.map(function (q, i) { return h('circle', { key: i, className: 'ag-min-pad', cx: q[0], cy: q[1], r: 3.5 }); }),
      hud ? h('g', { className: 'ag-min-hud' },
        h('path', { d: 'M40 8H24V24M160 8H176V24M40 154H24V138M160 154H176V138' }),
        h('text', { x: 100, y: 298, textAnchor: 'middle' }, (p && p.coords) || '20.674° N · 103.392° O')) : null);
  }
  // Flor de cempasúchil: tres anillos de pétalos y un centro rosa.
  function CempasuchilGlyph(p) {
    return h('svg', { className: cx('ag-cem', p && p.className), viewBox: '0 0 100 100', 'aria-hidden': true, style: p && p.style },
      ring(16, 37, 10, 50, 50, 0, 'ag-cem-1'), ring(12, 25, 9, 50, 50, 0.26, 'ag-cem-2'), ring(8, 14, 7, 50, 50, 0.2, 'ag-cem-1'),
      h('circle', { className: 'ag-cem-c', cx: 50, cy: 50, r: 7 }));
  }

  /* ---------- Íconos tapatíos ---------- */
  function Calavera(p) {
    return h(CalaveraGlyph, { variante: p.variante, className: cx(p.glow && 'ag-glow', p.className), style: Object.assign({ width: p.size || 160, height: 'auto', display: 'inline-block' }, p.style) });
  }
  function Minerva(p) {
    return h(MinervaGlyph, { hud: p.hud, coords: p.coords, className: cx(p.glow !== false && 'ag-glow', p.className), style: Object.assign({ width: p.size || 160, height: 'auto', display: 'inline-block' }, p.style) });
  }
  function Cempasuchil(p) {
    return h(CempasuchilGlyph, { className: cx(p.glow && 'ag-glow-n', p.className), style: Object.assign({ width: p.size || 64, height: 'auto', display: 'inline-block', transform: p.rotate ? 'rotate(' + p.rotate + 'deg)' : undefined }, p.style) });
  }

  /* ---------- Cyber ---------- */
  function PanelHUD(p) {
    return h('section', { className: cx('ag-hud', 'ag-hud-' + (p.tono || 'agave'), p.className), style: p.style },
      h('div', { className: 'ag-hud-frame' },
        h('div', { className: 'ag-hud-in' },
          (p.titulo || p.meta) ? h('header', { className: 'ag-hud-head' }, h('span', { className: 'ag-hud-tit' }, p.titulo), p.meta ? h('span', { className: 'ag-hud-meta' }, p.meta) : null) : null,
          h('div', { className: 'ag-hud-body' }, p.children))));
  }
  function TituloGlitch(p) {
    var txt = String(p.children == null ? '' : p.children);
    return h(p.as || 'div', { className: cx('ag-gl', p.className), 'data-text': txt, style: Object.assign({ fontSize: (p.size || 96) + 'px' }, p.style) },
      h('span', { className: 'ag-gl-base' }, txt),
      h('span', { className: 'ag-gl-slice', 'aria-hidden': true }, txt));
  }

  /* ---------- Texto y acciones ---------- */
  function Button(p) {
    var v = p.variant || 'primary';
    var rest = omit(p, ['variant', 'className', 'children', 'arrow']);
    return h('button', Object.assign({ type: 'button' }, rest, { className: cx('ag-btn', 'ag-btn-' + v, p.className) }),
      h('span', null, p.children), p.arrow === false ? null : h(PixelArrow));
  }

  function Highlight(p) {
    return h('span', { className: cx('ag-hl', 'ag-hl-' + (p.tono || 'naranja'), p.className), style: p.rotate != null ? { transform: 'rotate(' + p.rotate + 'deg)' } : undefined }, p.children);
  }

  function Kicker(p) {
    if (p.outline) return h('span', { className: cx('ag-kicker', 'ag-kicker-outline', p.className) }, p.children);
    return h('span', { className: cx('ag-kicker', p.className) }, p.trace === false ? null : h(TraceGlyph), p.children);
  }

  function Sello(p) {
    var id = useUid('sello');
    var s = p.size || 180;
    var anillo = p.anillo || 'AWS USER GROUP JALISCO · GUADALAJARA · ';
    var lines = String(p.centro || '').split('\n');
    var longest = lines.reduce(function (m, l) { return Math.max(m, Array.from(l).length); }, 1);
    var fs = p.tamCentro || Math.min(40, Math.round(118 / (longest * 0.56)));
    var y0 = 100 - (lines.length - 1) * fs * 0.5 + fs * 0.34 - (p.sub ? 8 : 0);
    return h('svg', {
      className: cx('ag-sello', 'ag-sello-' + (p.tono || 'naranja'), p.className), width: s, height: s, viewBox: '0 0 200 200', role: 'img',
      'aria-label': (p.centro || '').replace('\n', ' ') + (p.sub ? ' · ' + p.sub : ''), style: Object.assign({ transform: 'rotate(' + (p.rotate == null ? -12 : p.rotate) + 'deg)' }, p.style)
    },
      h('defs', null,
        h('path', { id: id + 'p', d: 'M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0' }),
        h('filter', { id: id + 'f', x: '-5%', y: '-5%', width: '110%', height: '110%' },
          h('feTurbulence', { type: 'fractalNoise', baseFrequency: 0.8, numOctaves: 2, seed: p.seed || 7, result: 'n' }),
          h('feDisplacementMap', { in: 'SourceGraphic', in2: 'n', scale: 1.6, xChannelSelector: 'R', yChannelSelector: 'G', result: 'd' }),
          h('feTurbulence', { type: 'fractalNoise', baseFrequency: 0.35, numOctaves: 3, seed: (p.seed || 7) + 4, result: 'g' }),
          h('feColorMatrix', { in: 'g', type: 'matrix', values: '0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -16 0 0 0 11.4', result: 'm' }),
          h('feComposite', { in: 'd', in2: 'm', operator: 'in' }))),
      h('g', { filter: 'url(#' + id + 'f)' },
        h('circle', { cx: 100, cy: 100, r: 95, fill: 'none', stroke: 'currentColor', strokeWidth: 5 }),
        h('circle', { cx: 100, cy: 100, r: 67, fill: 'none', stroke: 'currentColor', strokeWidth: 2.5 }),
        h('text', { className: 'ag-sello-ring' }, h('textPath', { href: '#' + id + 'p', textLength: 488, lengthAdjust: 'spacing' }, anillo)),
        h('text', { className: 'ag-sello-c', textAnchor: 'middle', style: { fontSize: fs + 'px' } },
          lines.map(function (l, i) { return h('tspan', { key: i, x: 100, y: y0 + i * fs * 0.98 }, l); })),
        p.sub ? h('text', { className: 'ag-sello-sub', textAnchor: 'middle', x: 100, y: y0 + (lines.length - 1) * fs * 0.98 + 20 }, p.sub) : null));
  }

  /* ---------- Fotos ---------- */
  function Polaroid(p) {
    var r = p.rotate || 0;
    return h('figure', { className: cx('ag-pol', p.className), style: Object.assign({ width: p.width || 220, transform: 'rotate(' + r + 'deg)', margin: 0 }, p.style) },
      p.tape === false ? null : h('span', { className: 'ag-pol-tape' }),
      h('div', { className: 'ag-pol-img' }, h('img', { src: p.src, alt: p.alt || p.caption || '' }), p.fecha ? h('span', { className: 'ag-pol-date' }, p.fecha) : null),
      p.caption ? h('figcaption', { className: 'ag-pol-cap' }, p.caption) : null);
  }

  function Visor(p) {
    return h('div', { className: cx('ag-vf', p.className), style: Object.assign({ width: p.width || 300, aspectRatio: p.ratio || '4 / 5' }, p.style) },
      p.src ? h('img', { src: p.src, alt: p.alt || '' }) : p.children,
      h('span', { className: 'ag-vf-grid', 'aria-hidden': true }),
      ['tl', 'tr', 'bl', 'br'].map(function (c) { return h('span', { key: c, className: 'ag-vf-c ag-vf-' + c, 'aria-hidden': true }); }),
      h('span', { className: 'ag-vf-af', 'aria-hidden': true }),
      h('div', { className: 'ag-vf-bar ag-vf-top' },
        p.rec === false ? h('span') : h('span', { className: 'ag-vf-rec' }, h('i'), 'REC'),
        h('span', { className: 'ag-vf-tc' }, p.tc || '00:00:00')),
      h('div', { className: 'ag-vf-bar ag-vf-bot' },
        h('span', { className: 'ag-vf-bat', 'aria-hidden': true }, h('i'), h('i'), h('i'), h('i', { className: 'off' })),
        h('span', null, p.fecha || '')));
  }

  /* ---------- Personas ---------- */
  function SpeakerCard(p) {
    var s = p.size || 96;
    return h('div', { className: cx('ag-sp', p.className), style: { '--ag-sp': s + 'px' } },
      h('div', { className: 'ag-sp-hex' }, h('span', { className: 'ag-sp-back' }), h('span', { className: 'ag-sp-ring' }), h('img', { src: p.photo, alt: p.name })),
      h('div', { className: 'ag-sp-body' },
        p.talk ? h('div', { className: 'ag-sp-talk' }, h(TraceGlyph), p.talk) : null,
        h('div', { className: 'ag-sp-name' }, p.name),
        h('div', { className: 'ag-sp-role' }, p.role)));
  }

  var ARTE = { agave: AgaveGlyph, calavera: CalaveraGlyph, minerva: MinervaGlyph, cempasuchil: CempasuchilGlyph };
  function CartaLoteria(p) {
    var w = p.width || 220, tono = p.tono || 'jacaranda';
    return h('figure', { className: cx('ag-lot', p.className), style: Object.assign({ width: w, '--ag-lot': w + 'px', transform: p.rotate ? 'rotate(' + p.rotate + 'deg)' : undefined }, p.style) },
      h('div', { className: 'ag-lot-in' },
        h('div', { className: cx('ag-lot-art', 'ag-lot-' + tono) },
          p.src ? h('img', { src: p.src, alt: p.alt || p.titulo || '', style: { objectFit: p.fit || 'cover' } }) : (p.children || h(ARTE[p.arte] || AgaveGlyph, p.arte === 'calavera' ? { variante: tono === 'noche' ? 'neon' : 'hueso' } : null)),
          p.numero != null ? h('span', { className: 'ag-lot-num' }, p.numero) : null),
        h('figcaption', { className: 'ag-lot-tit' }, p.titulo)));
  }

  /* ---------- Evento ---------- */
  function Boleto(p) {
    var data = [['Fecha', p.fecha], ['Hora', p.hora], ['Lugar', p.lugar]].filter(function (x) { return x[1]; });
    return h('div', { className: cx('ag-bol', p.className), style: p.style },
      h('div', { className: 'ag-bol-main' },
        p.evento ? h('div', { className: 'ag-bol-ev' }, p.evento) : null,
        h('div', { className: 'ag-bol-tit' }, p.titulo),
        h('div', { className: 'ag-bol-data' }, data.map(function (x) {
          return h('div', { key: x[0] }, h('div', { className: 'ag-bol-k' }, x[0]), h('div', { className: 'ag-bol-v' }, x[1]));
        })),
        h('div', { className: 'ag-bol-tiles', 'aria-hidden': true })),
      h('div', { className: 'ag-bol-stub' },
        h('div', { className: 'ag-bol-dia' }, p.dia),
        h('div', { className: 'ag-bol-mes' }, p.mes),
        h('div', { className: 'ag-bol-adm' }, p.nota || 'Admite uno')));
  }

  function AgendaLinea(p) {
    var ps = p.paradas || [], a = p.actual;
    return h('div', { className: cx('ag-lin', p.className), style: p.style },
      h('div', { className: 'ag-lin-head' },
        h('span', { className: 'ag-lin-badge' }, p.linea || 'UG'),
        h('div', null, h('div', { className: 'ag-lin-k' }, p.kicker || 'Ruta del meetup'), p.titulo ? h('div', { className: 'ag-lin-t' }, p.titulo) : null)),
      h('ol', { className: 'ag-lin-list' }, ps.map(function (s, i) {
        var now = i === a;
        return h('li', { key: i, className: cx('ag-lin-st', 'ag-lin-' + (s.tipo || 'parada'), now && 'is-now', a != null && i < a && 'is-done', a != null && i === a - 1 && 'is-prev') },
          h('span', { className: 'ag-lin-h' }, s.hora),
          h('span', { className: 'ag-lin-dot', 'aria-hidden': true }),
          h('div', { className: 'ag-lin-body' },
            h('div', { className: 'ag-lin-n' }, s.titulo, now ? h('span', { className: 'ag-lin-now' }, 'Estás aquí') : null),
            s.detalle ? h('div', { className: 'ag-lin-d' }, s.detalle) : null));
      })));
  }

  function Contador(p) {
    var ds = String(p.valor == null ? '' : p.valor).split('');
    return h('div', { className: cx('ag-cnt', p.className), role: 'timer', 'aria-label': [p.etiqueta, p.valor, p.unidad].filter(Boolean).join(' ') },
      p.etiqueta ? h('div', { className: 'ag-cnt-k' }, p.etiqueta) : null,
      h('div', { className: 'ag-cnt-row', 'aria-hidden': true }, ds.map(function (d, i) { return h('span', { key: i, className: 'ag-cnt-t' }, d); })),
      p.unidad ? h('div', { className: 'ag-cnt-u' }, p.unidad) : null);
  }

  /* ---------- Ornamento ---------- */
  function flagShape(W, H) {
    var pts = ['0,0', W + ',0', W + ',' + (H - 9)], t = 8, n = Math.round(W / t);
    for (var k = 1; k <= n; k++) pts.push((W - k * t / 1) + ',' + (k % 2 ? H : H - 9));
    pts.push('0,' + (H - 9));
    return pts.join(' ');
  }
  function PapelPicado(p) {
    var id = useUid('pp');
    var chars = p.texto ? Array.from(p.texto) : null;
    var n = chars ? chars.length : (p.banderas || 6);
    var W = 64, H = 84, G = 10, total = n * (W + G) + G, sag = p.caida == null ? 14 : p.caida;
    var tonos = p.tonos || TONOS, SH = H + sag + 22;
    var flags = [], ci = 0;
    for (var i = 0; i < n; i++) {
      var ch = chars ? chars[i] : null;
      if (ch === ' ') continue;
      var x = G + i * (W + G), c = (x + W / 2) / total, y = 6 + 4 * sag * c * (1 - c);
      var rot = (i % 2 ? 2.5 : -2.5) * (p.viento === false ? 0 : 1);
      var mid = id + 'm' + i, tono = tonos[ci++ % tonos.length];
      var holes = [];
      for (var hx = 7; hx < W - 4; hx += 10) holes.push(h('circle', { key: 'h' + hx, cx: hx, cy: 9, r: 2, fill: '#000' }));
      var cut = ch
        ? h('text', { x: W / 2, y: H * 0.68, textAnchor: 'middle', fill: '#000', className: 'ag-pp-ch' }, ch)
        : (p.motivo || 'calavera') === 'calavera' ? h('g', null,
          h('circle', { cx: 32, cy: 37, r: 16, fill: '#000' }), h('rect', { x: 22, y: 42, width: 20, height: 16, rx: 3, fill: '#000' }),
          h('circle', { cx: 26, cy: 37, r: 5, fill: '#fff' }), h('circle', { cx: 38, cy: 37, r: 5, fill: '#fff' }),
          h('polygon', { points: '32,43 29.5,48 34.5,48', fill: '#fff' }),
          h('rect', { x: 26, y: 51, width: 2, height: 6, fill: '#fff' }), h('rect', { x: 31, y: 51, width: 2, height: 6, fill: '#fff' }), h('rect', { x: 36, y: 51, width: 2, height: 6, fill: '#fff' }),
          h('circle', { cx: 11, cy: 24, r: 3, fill: '#000' }), h('circle', { cx: 53, cy: 24, r: 3, fill: '#000' }),
          h('rect', { x: 9, y: 64, width: 6, height: 6, fill: '#000' }), h('rect', { x: 49, y: 64, width: 6, height: 6, fill: '#000' }), h('rect', { x: 29, y: 66, width: 6, height: 6, fill: '#000' }))
        : h('g', { fill: '#000' },
          h('polygon', { points: '32,20 50,30 50,50 32,60 14,50 14,30', fill: 'none', stroke: '#000', strokeWidth: 4, strokeLinejoin: 'round' }),
          h('circle', { cx: 32, cy: 40, r: 5 }),
          h('rect', { x: 6, y: 64, width: 6, height: 6 }), h('rect', { x: 52, y: 64, width: 6, height: 6 }),
          h('rect', { x: 29, y: 66, width: 6, height: 6 }));
      flags.push(h('g', { key: i, transform: 'translate(' + x + ' ' + y + ') rotate(' + rot + ' ' + W / 2 + ' 0)' },
        h('mask', { id: mid, maskUnits: 'userSpaceOnUse', x: -4, y: -4, width: W + 8, height: H + 8 },
          h('polygon', { points: flagShape(W, H), fill: '#fff' }), holes, cut),
        h('rect', { className: 'ag-f-' + tono, x: 0, y: 0, width: W, height: H, mask: 'url(#' + mid + ')' }),
        h('rect', { className: 'ag-f-' + tono + ' ag-pp-fold', x: 0, y: 0, width: W, height: 4 })));
    }
    return h('svg', { className: cx('ag-pp', p.className), width: total, height: SH, viewBox: '0 0 ' + total + ' ' + SH, role: 'img', 'aria-label': p.texto || 'Papel picado', style: p.style },
      flags,
      h('path', { className: 'ag-pp-string', d: 'M0 6 Q' + total / 2 + ' ' + (6 + 2 * sag) + ' ' + total + ' 6', fill: 'none' }));
  }

  function Traza(p) {
    var senda = p.variante === 'senda';
    return h('div', { className: cx('ag-tr', senda && 'ag-tr-senda', p.className), role: 'separator', style: p.style },
      h('span', { className: 'ag-tr-l' }),
      senda ? h(CempasuchilGlyph, { className: 'ag-tr-g ag-tr-flor' }) : h(AgaveGlyph, { className: 'ag-tr-g' }),
      p.children ? h('span', { className: 'ag-tr-txt' }, p.children) : null,
      h('span', { className: 'ag-tr-r' }));
  }

  /* ================= BASE + EDICIONES ================= */
  // Un evento de muestra: todas las ediciones reciben este mismo objeto.
  var EVENTO = {
    nombre: 'Meetup de Halloween', gancho: '¡Es mañana!', dia: '5', mes: 'NOV', fecha: 'Jue 5 nov', hora: '7:00 PM',
    lugar: 'SoftServe · Piso 21', ciudad: 'Guadalajara',
    titulo: 'Workshop: agentes de IA con Strands SDK',
    speakers: [
      { nombre: 'Axel Espinosa', alias: 'El Agente', tema: 'Workshop · Strands SDK' },
      { nombre: 'Guillermo Galván', alias: 'El Arquitecto', tema: 'Charla · Bedrock AgentCore' }],
    extras: ['Pizza', 'Disfraces', 'Kahoot'],
    cta: 'Regístrate en Meetup.com',
    agenda: [
      { hora: '7:00', titulo: 'Bienvenida y código de conducta' },
      { hora: '7:15', titulo: 'Bedrock AgentCore - G. Galván' },
      { hora: '7:50', titulo: 'Break: pizza y fotos' },
      { hora: '8:10', titulo: 'Workshop: Strands SDK - A. Espinosa' },
      { hora: '9:15', titulo: 'Kahoot + concurso de disfraces' }]
  };
  function ev(p) { return Object.assign({}, EVENTO, p.evento || {}); }
  var CUATRO = ['naranja', 'rosa', 'jacaranda', 'agave'];
  function up(s) { return String(s || '').toUpperCase(); }
  function starPts(n, inner) {
    var o = [];
    for (var i = 0; i < n * 2; i++) { var a = Math.PI * i / n - Math.PI / 2, r = i % 2 ? inner : 1; o.push((50 + 50 * r * Math.cos(a)).toFixed(1) + '% ' + (50 + 50 * r * Math.sin(a)).toFixed(1) + '%'); }
    return 'polygon(' + o.join(',') + ')';
  }
  // Lienzo: el formato 1080×1350 de Instagram dibujado a 540×675 y escalado. Siempre lleva la barra de cuatro colores abajo.
  function Lienzo(p, cls, kids) {
    var s = p.escala || 1;
    return h('div', { className: cx('ag-lz', p.className), style: Object.assign({ width: 540 * s, height: 675 * s }, p.style) },
      h('div', { className: cx('ag-lz-in', cls), style: { transform: 'scale(' + s + ')' } }, kids,
        p.barra === false ? null : h(BarraUG, { className: 'ag-lz-barra' })));
  }
  function BarraUG(p) {
    return h('div', { className: cx('ag-barra', p && p.className), 'aria-hidden': true }, CUATRO.map(function (c) { return h('i', { key: c, className: 'ag-bg-' + c }); }));
  }
  function LogoUG(p) {
    return p.logo ? h('img', { className: 'ag-logo', src: p.logo, alt: 'AWS User Group Jalisco', style: { height: p.size || 34 } })
      : h('svg', { className: 'ag-logo', viewBox: '0 0 40 44', style: { height: p.size || 34 }, 'aria-hidden': true }, h('polygon', { points: hexPts(20, 22, 19), className: 'ag-logo-hex' }), h('text', { x: 20, y: 27, textAnchor: 'middle', className: 'ag-logo-t' }, 'UG'));
  }

  /* ---------- Base ---------- */
  // Hexágonos concéntricos del logo en las cuatro tintas: la firma cinética del UG.
  function Hexacinetico(p) {
    var W = p.width || 540, H = p.height || 400, cx0 = p.cx == null ? W / 2 : p.cx, cy0 = p.cy == null ? H / 2 : p.cy;
    var paso = p.paso || 14, r0 = p.hueco || 70, rings = [], tonos = p.tonos || CUATRO;
    var max = Math.hypot(Math.max(cx0, W - cx0), Math.max(cy0, H - cy0)) * 1.2;
    for (var r = r0, i = 0; r < max; r += paso, i++) rings.push(h('polygon', { key: i, className: 'ag-st-' + tonos[i % tonos.length], points: hexPts(cx0, cy0, r), strokeWidth: p.grosor || 5 }));
    return h('div', { className: cx('ag-hxk', p.className), style: Object.assign({ width: W, height: H }, p.style) },
      h('svg', { width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, 'aria-hidden': true }, rings),
      p.children ? h('div', { className: 'ag-hxk-c', style: { left: cx0 - r0 * 0.87, top: cy0 - r0, width: r0 * 1.74, height: r0 * 2 } }, p.children) : null);
  }
  function TituloCinetico(p) {
    // Monoton no trae ¡ ni ¿: esos signos van en Montserrat para que no se vean como !.
    var kids = typeof p.children === 'string' ? p.children.split(/([¡¿])/).map(function (x, i) { return /^[¡¿]$/.test(x) ? h('span', { key: i, className: 'ag-tk-inv' }, x) : x; }) : p.children;
    return h(p.as || 'div', { className: cx('ag-tk', p.className), style: Object.assign({ fontSize: (p.size || 56) + 'px' }, p.style) }, kids);
  }
  function FirmaUG(p) {
    return h('div', { className: cx('ag-firma', p.className), style: p.style }, h(BarraUG),
      h('div', { className: 'ag-firma-row' }, h(LogoUG, { logo: p.logo }), h('b', null, 'AWS USER GROUP JALISCO'), p.extra ? h('span', null, p.extra) : null));
  }
  function CartelCinetico(p) {
    var e = ev(p);
    return Lienzo(Object.assign({ barra: false }, p), 'ag-ck', [
      h(Hexacinetico, { key: 'hx', width: 540, height: 405, cy: 210, hueco: 92 },
        h('div', { className: 'ag-ck-dia' }, h('div', { className: 'ag-tk ag-ck-n' }, e.dia), h('div', { className: 'ag-tk ag-ck-m' }, e.mes))),
      h('div', { key: 'b', className: 'ag-ck-panel' },
        h(TituloCinetico, { size: 50 }, up(e.gancho)),
        h('div', { className: 'ag-ck-t' }, e.titulo),
        h('div', { className: 'ag-ck-d' }, [e.fecha, e.hora, e.lugar].join(' · ')),
        h(FirmaUG, { logo: p.logo, extra: e.nombre }))]);
  }

  /* ---------- Piezas compartidas por las ediciones ---------- */
  // Un renglón que crece hasta llenar `ancho` sin pasar de `max`: un nombre largo se achica en vez de encimarse.
  function Renglon(p) {
    var ref = R.useRef(null), texto = String(p.children);
    R.useLayoutEffect(function () {
      var el = ref.current, vivo = true;
      function ajusta() {
        if (!vivo || !el) return;
        el.style.fontSize = '100px';
        el.style.fontSize = Math.min(p.max, Math.floor(p.ancho / el.offsetWidth * 1000) / 10) + 'px';
      }
      ajusta();
      document.fonts.ready.then(ajusta);
      document.fonts.addEventListener('loadingdone', ajusta);
      return function () { vivo = false; document.fonts.removeEventListener('loadingdone', ajusta); };
    }, [texto, p.ancho, p.max]);
    return h('div', { className: cx('ag-rg', p.className), style: { fontSize: p.max } }, h('span', { ref: ref }, texto));
  }
  // Un bloque de varios renglones que achica la letra hasta caber en el alto que le toca.
  function Bloque(p) {
    var ref = R.useRef(null);
    R.useLayoutEffect(function () {
      var el = ref.current, vivo = true;
      function ajusta() {
        if (!vivo || !el) return;
        for (var t = p.max; t >= p.min; t -= 0.5) { el.style.fontSize = t + 'px'; if (el.scrollHeight <= el.clientHeight) return; }
      }
      ajusta();
      document.fonts.ready.then(ajusta);
      document.fonts.addEventListener('loadingdone', ajusta);
      return function () { vivo = false; document.fonts.removeEventListener('loadingdone', ajusta); };
    });
    return h('div', { ref: ref, className: p.className, style: { fontSize: p.max } }, p.children);
  }
  // Los datos del meetup, siempre en el mismo lugar: cuándo, dónde y logo. Cada edición le pone su color.
  function Pie(p) {
    var e = p.e;
    return h('div', { className: 'ag-pie' },
      h('div', { className: 'ag-pie-cuando' }, h(Renglon, { ancho: 232, max: 30 }, up(e.fecha + ' · ' + e.hora))),
      h('div', { className: 'ag-pie-donde' }, h(Renglon, { ancho: 196, max: 16 }, up(e.lugar)), h(Renglon, { ancho: 196, max: 12 }, [e.ciudad, 'Entrada libre'].concat(e.extras.slice(0, 1)).filter(Boolean).join(' · '))),
      h(LogoUG, { logo: p.logo, size: 42 }));
  }
  function Capas(p) { return p.src.map(function (s) { return h('img', { key: s, src: s, alt: '' }); }); }

  /* ---------- Edición Lucha libre (caricatura retrofuturista) ---------- */
  var TONOS_MASCARA = ['rosa', 'jacaranda', 'agave', 'naranja'], MOTIVOS = ['circuito', 'hexagono', 'calavera'], PIELES = ['clara', 'media', 'morena', 'oscura'], CUERPOS = ['fuerte', 'agil', 'robusto'];
  function unoDe(v, lista, def) { return lista.indexOf(v) < 0 ? def : v; }
  function Mascara(p) {
    return h('span', { className: cx('ag-ms', p.className), style: { width: p.size || 150 }, role: 'img', 'aria-label': 'Máscara' + (p.nombre ? ' de ' + p.nombre : '') },
      h(Capas, { src: mascara(unoDe(p.tono, TONOS_MASCARA, 'rosa'), unoDe(p.motivo, MOTIVOS, 'circuito'), unoDe(p.piel, PIELES, 'media')) }));
  }
  function Marquesina(p) {
    var focos = [];
    for (var i = 0; i < 17; i++) { focos.push([62 + i * 26, 23]); focos.push([62 + i * 26, 101]); }
    return h('div', { className: 'ag-lu-marq' },
      h('svg', { width: 540, height: 124, viewBox: '0 0 540 124', 'aria-hidden': true },
        h('polygon', { className: 'ag-lu-m1', points: '46,12 494,12 526,62 494,112 46,112 14,62' }),
        h('polygon', { className: 'ag-lu-m2', points: '54,32 486,32 505,62 486,92 54,92 35,62' }),
        focos.map(function (q, k) { return h('circle', { key: k, className: (k >> 1) % 2 ? 'ag-lu-f2' : 'ag-lu-f1', cx: q[0], cy: q[1], r: 4 }); })),
      h(Renglon, { className: 'ag-lu-tit', ancho: 386, max: 56 }, up(p.texto)));
  }
  function CartelLucha(p) {
    var e = ev(p), sp = e.speakers.slice(0, 2), defs = [{ tono: 'rosa', motivo: 'circuito' }, { tono: 'jacaranda', motivo: 'hexagono' }];
    var gente = sp.map(function (s, i) {
      var m = s.luchador || {};
      return { s: s, lado: i ? 'der' : 'izq', tono: unoDe(m.tono, TONOS_MASCARA, defs[i].tono), motivo: unoDe(m.motivo, MOTIVOS, defs[i].motivo), cuerpo: unoDe(m.cuerpo, CUERPOS, 'fuerte'), piel: unoDe(m.piel, PIELES, 'media'), trenza: !!m.trenza };
    });
    return Lienzo(p, cx('ag-lu', gente.length === 1 && 'ag-lu-solo'), [
      h('img', { key: 'a', className: 'ag-lu-arena', src: ARENA, alt: '' }),
      h(Marquesina, { key: 'm', texto: p.funcion || 'FUNCIÓN ESTELAR' }),
      h('img', { key: 'b', className: 'ag-lu-bicho', src: BICHO, alt: '' }),
      h('svg', { key: 'c', className: 'ag-lu-cuerdas', width: 540, height: 130, viewBox: '0 0 540 130', 'aria-hidden': true }, CUATRO.map(function (c, i) {
        var d = 'M-6 ' + (10 + i * 27) + 'Q270 ' + (24 + i * 27) + ' 546 ' + (10 + i * 27);
        return h('g', { key: c }, h('path', { className: 'ag-lu-c0', d: d }), h('path', { className: 'ag-lu-c-' + c, d: d }));
      })),
      gente.map(function (g) { return h('div', { key: 'l' + g.lado, className: 'ag-lu-l ag-lu-' + g.lado, role: 'img', 'aria-label': g.s.nombre + ' con máscara ' + g.tono }, h(Capas, { src: luchador(g.lado, g) })); }),
      h('div', { key: 'n', className: 'ag-lu-placas' }, gente.map(function (g) {
        return h('div', { key: g.lado, className: cx('ag-lu-placa', 'ag-lu-p-' + g.tono) },
          h(Renglon, { className: 'ag-lu-n', ancho: gente.length > 1 ? 222 : 440, max: 31 }, up(g.s.nombre)),
          h(Renglon, { className: 'ag-lu-a', ancho: gente.length > 1 ? 222 : 440, max: 12.5 }, [g.s.alias && '“' + g.s.alias + '”', g.s.tema.split('·').pop().trim()].filter(Boolean).join(' · ')));
      })),
      h('div', { key: 'v', className: 'ag-lu-vs' }, h('span', null, 'VS.'), h(Renglon, { className: 'ag-lu-rival', ancho: 400, max: 46 }, up(p.rival || 'LOS BUGS'))),
      h(Renglon, { key: 'k', className: 'ag-lu-lema', ancho: 500, max: 13.5 }, up(p.lema || 'A 2 DE 3 CAÍDAS SIN LÍMITE DE DEPLOYS')),
      h(Pie, { key: 'f', e: e, logo: p.logo })]);
  }

  /* ---------- Edición Sonidero (caricatura retrofuturista) ---------- */
  function CartelSonidero(p) {
    var e = ev(p), sp = e.speakers.slice(0, 2), resto = e.nombre.replace(/^meetup\s*/i, '');
    return Lienzo(p, 'ag-so', [
      h('img', { key: 'z', className: 'ag-so-plaza', src: PLAZA, alt: '' }),
      h('div', { key: 1, className: 'ag-so-top' }, 'AWS USER GROUP JALISCO PRESENTA'),
      h(Renglon, { key: 2, className: 'ag-so-t1', ancho: 496, max: 66 }, up(p.titular || 'GRAN MEETUP')),
      h('img', { key: 'b1', className: 'ag-so-bafle ag-so-izq', src: BAFLE, alt: '' }), h('img', { key: 'b2', className: 'ag-so-bafle ag-so-der', src: BAFLE, alt: '' }),
      resto ? h('div', { key: 3, className: 'ag-so-t2' }, h(Renglon, { ancho: 330, max: 32 }, up(resto))) : null,
      h('img', { key: 'd', className: 'ag-so-dj', src: DJ, alt: 'Robot DJ con penacho de agave en la consola' }),
      h('div', { key: 4, className: 'ag-so-star' }, h('i', { style: { clipPath: starPts(13, 0.8) } }), h('i', { className: 'b', style: { clipPath: starPts(13, 0.8) } }),
        h('div', null, up(e.gancho).split(/\s+/).slice(0, 3).map(function (w, i) { return h(Renglon, { key: i, ancho: 78, max: 25 }, w); }))),
      h('img', { key: 'p', className: 'ag-so-publico', src: PUBLICO, alt: '' }),
      h('div', { key: 5, className: 'ag-so-gente' }, h('div', { className: 'ag-so-k' }, sp.length ? 'CON LA PARTICIPACIÓN ESPECIAL DE' : up(e.cta)),
        (sp.length ? sp : [{ nombre: e.titulo.split(':').pop().trim(), tema: e.titulo.split(':').length > 1 ? e.titulo.split(':')[0] : 'AWS User Group Jalisco' }]).map(function (s) { return h('div', { key: s.nombre, className: 'ag-so-sp' }, h(Renglon, { className: 'ag-so-n', ancho: 480, max: 25 }, up(s.nombre)), h(Renglon, { className: 'ag-so-r', ancho: 480, max: 12.5 }, s.tema)); })),
      h(Pie, { key: 6, e: e, logo: p.logo })]);
  }

  /* ---------- Edición Messenger (caricatura retrofuturista) ---------- */
  function VentanaMessenger(p) {
    var e = ev(p), sp = e.speakers.slice(0, 2), yo = p.pregunta || '¿y hay pizza o q?';
    var msgs = p.mensajes || [
      { de: 'UG Jalisco', grande: e.gancho, txt: e.nombre + ', ' + e.hora + ' en ' + e.lugar.split('·')[0].trim() },
      { zumbido: true },
      { de: 'tú', txt: yo },
      { de: 'UG Jalisco', txt: e.extras.concat(e.titulo).join(' + ').toLowerCase() },
      { de: 'UG Jalisco', txt: e.cta.toLowerCase() + ', quedan pocos lugares' }];
    var avisos = sp.length ? sp.map(function (s) { return { n: s.nombre, t: s.tema, d: 'acaba de iniciar sesión' }; }) : [{ n: 'UG Jalisco', t: e.titulo, d: 'acaba de iniciar sesión' }];
    return Lienzo(p, 'ag-me', [
      h('img', { key: 'z', className: 'ag-me-fondo', src: ESCRITORIO, alt: '' }),
      h('div', { key: 's1', className: 'ag-me-w ag-me-s1' }), h('div', { key: 's2', className: 'ag-me-w ag-me-s2' }),
      h('div', { key: 'w', className: 'ag-me-w' },
        h('div', { className: 'ag-me-hd' }, h('span', null, '~*UG JaLiScO*~ · Conversación'), h('i', null, '_'), h('i', null, '□'), h('i', { className: 'x' }, '×')),
        h('div', { className: 'ag-me-tl' }, ['Invitar', 'Enviar archivos', 'Zumbido', 'Juegos'].map(function (t) { return h('span', { key: t }, t); })),
        h('div', { className: 'ag-me-who' }, h(Renglon, { ancho: 470, max: 19 }, '~*UG JaLiScO*~ ♥ ' + e.gancho.toLowerCase()), h(Renglon, { className: 'ag-me-mut', ancho: 470, max: 12.5 }, '♪ Escuchando: ' + e.titulo)),
        h('div', { className: 'ag-me-cuerpo' },
          h(Bloque, { className: 'ag-me-log', max: 15.5, min: 8 }, msgs.map(function (m, i) {
            if (m.zumbido) return h('div', { key: i, className: 'ag-me-sys' }, '¡UG Jalisco te envió un zumbido!');
            return h('div', { key: i, className: 'ag-me-msg' }, h('div', { className: cx('ag-me-de', m.de === 'tú' && 'yo') }, m.de + (m.de === 'tú' ? ' dices:' : ' dice:')),
              m.grande ? h(Renglon, { className: 'ag-me-gr', ancho: 330, max: 42 }, up(m.grande)) : null, m.txt ? h('div', null, m.txt) : null);
          })),
          h('div', { className: 'ag-me-fotos' },
            h('div', { className: 'ag-me-av' }, h('img', { src: DJ, alt: 'Foto de perfil del UG: el robot DJ' })), h('div', { className: 'ag-me-on' }, 'Conectado'),
            h('div', { className: 'ag-me-av ag-me-tu' }, h('img', { src: PULPO, alt: 'Tu foto de perfil: el pulpo taquero' })))),
        h('div', { className: 'ag-me-in' }, h('div', null, 'Escribe un mensaje...'), h('b', null, 'Enviar'))),
      h('div', { key: 't', className: 'ag-me-avisos' }, avisos.map(function (v) {
        return h('div', { key: v.n, className: 'ag-me-toast' },
          h('svg', { width: 34, height: 38, viewBox: '0 0 34 38', 'aria-hidden': true }, h('path', { d: 'M3 35Q3 20 17 20T31 35Z' }), h('circle', { cx: 17, cy: 11, r: 8.5 })),
          h('div', null, h(Renglon, { ancho: 182, max: 16 }, v.n), h(Renglon, { className: 'ag-me-tema', ancho: 182, max: 12.5 }, v.t), h(Renglon, { className: 'ag-me-mut', ancho: 182, max: 11 }, v.d)));
      })),
      h(Pie, { key: 'f', e: e, logo: p.logo })]);
  }

  /* ---------- Edición Reproductor (caricatura retrofuturista) ---------- */
  var BOTONES = { Anterior: 'M5 4V16M17 4L8 10L17 16Z', Reproducir: 'M6 3.5L17 10L6 16.5Z', Pausa: 'M7 4V16M13 4V16', Detener: 'M5 5H15V15H5Z', Siguiente: 'M15 4V16M3 4L12 10L3 16Z' };
  function Reproductor(p) {
    var e = ev(p), ag = (e.agenda.length ? e.agenda : [{ hora: e.hora, titulo: e.titulo }]).slice(0, 7), a = Math.min(p.actual == null ? 3 : p.actual, ag.length - 1);
    var bars = [4, 7, 5, 9, 6, 8, 5, 10, 7, 5, 8, 6, 4, 7, 6, 9, 4, 6];
    return Lienzo(p, 'ag-rp', [
      h('img', { key: 'z', className: 'ag-rp-fondo', src: TOCADA, alt: '' }),
      h('div', { key: 1, className: 'ag-rp-head' }, h('div', { className: 'ag-rp-k' }, 'AWS USER GROUP JALISCO'), h(Renglon, { className: 'ag-rp-t', ancho: 420, max: 54 }, up(e.gancho)), h(Renglon, { className: 'ag-rp-s', ancho: 420, max: 16 }, e.nombre + ' · ponle play')),
      h('div', { key: 2, className: 'ag-rp-skin' },
        h('div', { className: 'ag-rp-disco' }, h('img', { className: 'ag-rp-plaza', src: PLAZA, alt: '' }), h('img', { className: 'ag-rp-dj', src: DJ, alt: 'Portada: el robot DJ en la consola' })),
        h('div', { className: 'ag-rp-der' },
          h('div', { className: 'ag-rp-lcd' },
            h('div', { className: 'ag-rp-hora' }, h('div', { className: 'ag-rp-time' }, e.hora.replace(/\s*[AP]M/i, '').padStart(5, '0')), h('div', { className: 'ag-rp-meta' }, /AM/i.test(e.hora) ? 'AM' : 'PM')),
            h(Renglon, { className: 'ag-rp-marq', ancho: 262, max: 21 }, '♪ ' + (a + 1) + '. ' + ag[a].titulo),
            h('div', { className: 'ag-rp-viz' }, bars.map(function (b, i) { return h('s', { key: i, style: { height: b * 4 - 1 } }); }))),
          h('div', { className: 'ag-rp-sl' }, h('i', { style: { left: (100 * (a + 0.5) / ag.length) + '%' } })),
          h('div', { className: 'ag-rp-btns' }, Object.keys(BOTONES).map(function (b) { return h('svg', { key: b, className: b === 'Reproducir' ? 'on' : null, viewBox: '0 0 20 20', 'aria-hidden': true }, h('path', { d: BOTONES[b] })); })))),
      h('div', { key: 3, className: 'ag-rp-lista' },
        h('div', { className: 'ag-rp-tb' }, h('span', null, 'LISTA DE REPRODUCCIÓN'), h('span', null, ag.length + (ag.length === 1 ? ' pista' : ' pistas'))),
        ag.map(function (t, i) { return h('div', { key: i, className: cx('ag-rp-pi', i === a && 'on') }, h('b', null, i === a ? '►' : i + 1), h(Renglon, { ancho: 380, max: 18 }, t.titulo), h('i', null, t.hora)); })),
      h(Pie, { key: 4, e: e, logo: p.logo })]);
  }

  /* ---------- Edición Vaporwave (caricatura retrofuturista) ---------- */
  function CartelVapor(p) {
    var e = ev(p), sp = e.speakers.slice(0, 2), t = e.titulo.split(':');
    var ventanas = sp.length ? sp.map(function (s) { var k = s.tema.split('·'); return { n: k.pop().trim(), d: k.concat(s.nombre).map(function (x) { return x.trim(); }).join(' · ') }; })
      : [{ n: t.pop().trim().replace(/^./, up), d: t.concat('AWS User Group Jalisco').join(' · ') }];
    var ancho = ventanas.length > 1 ? 222 : 470;
    return Lienzo(p, 'ag-vp', [
      h('img', { key: 'z', className: 'ag-vp-ciudad', src: CIUDAD, alt: '' }),
      h('div', { key: 1, className: 'ag-vp-top' }, 'AWS USER GROUP JALISCO'),
      h('img', { key: 'm', className: 'ag-vp-min', src: MINERVA, alt: 'La Minerva como androide, con lanza de neón, escudo de hexágonos y una lechuza, sobre la glorieta flotante' }),
      h(Renglon, { key: 2, className: 'ag-vp-t', ancho: 470, max: 68 }, e.gancho),
      h(Renglon, { key: 3, className: 'ag-vp-n', ancho: 380, max: 16 }, up(e.nombre)),
      h('div', { key: 4, className: 'ag-vp-vs' }, ventanas.map(function (v, i) {
        return h('div', { key: i, className: cx('ag-vp-win', i && 'ag-vp-w2') },
          h('div', { className: 'ag-vp-wt' }, h(Renglon, { ancho: ancho - 62, max: 17 }, v.n.toLowerCase().replace(/\s+/g, '_') + (i ? '.txt' : '.exe')), h('i', null, '_'), h('i', null, '□'), h('i', { className: 'x' }, '×')),
          h('div', { className: 'ag-vp-wb' }, h(Renglon, { className: 'ag-vp-wn', ancho: ancho, max: 23 }, v.n), h(Renglon, { className: 'ag-vp-wd', ancho: ancho, max: 13 }, v.d)));
      })),
      h(Pie, { key: 5, e: e, logo: p.logo })]);
  }

  /* ---------- Edición Historieta (caricatura retrofuturista) ---------- */
  function Historieta(p) {
    var e = ev(p), sp = e.speakers.slice(0, 2), t = e.titulo.split(':');
    var dialogo = up(p.dialogo || '¿¡Y si mañana hacemos un agente de IA?!');
    var capitulos = sp.length ? sp.map(function (s) { var k = s.tema.split('·'); return { n: k.pop().trim(), d: k.concat(s.nombre).map(function (x) { return x.trim(); }).join(' · ') }; })
      : [{ n: t.pop().trim(), d: t.concat('AWS User Group Jalisco').join(' · ') }];
    var ancho = capitulos.length > 1 ? 226 : 484;
    return Lienzo(p, 'ag-hi', [
      h('img', { key: 'z', className: 'ag-hi-hoja', src: PAGINA, alt: '' }),
      h('div', { key: 1, className: 'ag-hi-top' }, h(Renglon, { className: 'ag-hi-serie', ancho: 400, max: 35 }, up(p.serie || 'Las aventuras del UG')), h('div', { className: 'ag-hi-num' }, h(Renglon, { ancho: 84, max: 15 }, 'NÚM. ' + e.dia + ' · $0'))),
      h('div', { key: 2, className: 'ag-hi-v1' }, h('img', { src: SERVIDOR, alt: 'Un servidor caído, convertido en monstruo de cables, marca error 503' })),
      h('div', { key: 3, className: 'ag-hi-v2' }, h('img', { src: RETRATO, alt: '' })),
      h('div', { key: 4, className: 'ag-hi-v3' }, h('img', { src: SERVIDOR, alt: '' })),
      h('img', { key: 'm', className: 'ag-hi-hoja', src: MARCOS, alt: '' }),
      h('div', { key: 5, className: 'ag-hi-cap' }, h(Renglon, { ancho: 176, max: 13.5 }, up(e.ciudad + ', la noche anterior...'))),
      h('div', { key: 6, className: 'ag-hi-crash' }, '¡CRASH!'),
      h('div', { key: 7, className: 'ag-hi-bub', style: { fontSize: Math.min(20, Math.floor(1120 / Math.sqrt(dialogo.length)) / 10) } }, h('svg', { width: 32, height: 26, viewBox: '0 0 32 26', 'aria-hidden': true }, h('path', { d: 'M0 2H6L29 16L4 20H0Z', fill: '#fff' }), h('path', { d: 'M5.5 2L29 16L5.5 19.5', fill: 'none', stroke: '#180e22', strokeWidth: 3.5, strokeLinejoin: 'round' })), h('span', null, dialogo)),
      h('img', { key: 'h', className: 'ag-hi-ella', src: HEROINA, alt: 'La heroína agave, con capa de pencas y antifaz, le da un puñetazo al servidor' }),
      h('div', { key: 8, className: 'ag-hi-boom' }, h('i', { style: { clipPath: starPts(23, 0.8) } }), h('i', { className: 'b', style: { clipPath: starPts(23, 0.8) } }), h(Renglon, { ancho: 400, max: 78 }, up(e.gancho))),
      h('div', { key: 9, className: 'ag-hi-caps' }, capitulos.map(function (c, i) {
        return h('div', { key: i, className: cx('ag-hi-c', i && 'ag-hi-c2') }, h(Renglon, { className: 'ag-hi-cn', ancho: ancho, max: 30 }, up(c.n)), h(Renglon, { className: 'ag-hi-cd', ancho: ancho, max: 13 }, c.d));
      })),
      h('div', { key: 10, className: 'ag-hi-sigue' }, h(Renglon, { ancho: 440, max: 15 }, 'CONTINUARÁ EN: ' + up(e.nombre))),
      h(Pie, { key: 11, e: e, logo: p.logo })]);
  }

  /* ---------- Edición Rótulo (caricatura retrofuturista) ---------- */
  function Rotulo(p) {
    var e = ev(p), sp = e.speakers.slice(0, 2), t = e.titulo.split(':');
    var platos = p.menu ? p.menu.slice(0, 5).map(function (x) { return { n: x }; })
      : sp.length ? sp.map(function (s) { var k = s.tema.split('·'); return { n: k.pop().trim(), d: k.concat(s.nombre).map(function (x) { return x.trim(); }).join(' · ') }; })
      : [{ n: t.pop().trim(), d: t.concat('AWS User Group Jalisco').join(' · ') }];
    return Lienzo(p, 'ag-ro', [
      h('img', { key: 'z', className: 'ag-ro-puesto', src: PUESTO, alt: '' }),
      h(Renglon, { key: 1, className: 'ag-ro-k', ancho: 210, max: 23 }, e.nombre),
      h(Renglon, { key: 2, className: 'ag-ro-t', ancho: 462, max: 44 }, up(e.gancho)),
      h('div', { key: 3, className: 'ag-ro-ab' }, h(Renglon, { ancho: 72, max: 16 }, 'ABIERTO'), h(Renglon, { ancho: 72, max: 19 }, up(e.hora))),
      h('img', { key: 'p', className: 'ag-ro-pulpo', src: PULPO, alt: 'Pulpo taquero con gorro y mandil: corta del trompo, sirve tacos y teclea en su laptop' }),
      h('div', { key: 4, className: cx('ag-ro-menu', p.menu && 'ag-ro-lista') },
        h('div', { className: 'ag-ro-mt' }, h('span', null, 'Menú del día')),
        platos.map(function (x, i) {
          return h('div', { key: i, className: 'ag-ro-pl' },
            h('div', { className: 'ag-ro-r' }, h(Renglon, { ancho: 410, max: p.menu ? 16 : 23 }, p.menu ? x.n : up(x.n)), h('i'), h('b', null, '$0')),
            x.d ? h(Renglon, { className: 'ag-ro-d', ancho: 410, max: 12.5 }, x.d) : null);
        }),
        !p.menu && e.extras.length ? h(Renglon, { className: 'ag-ro-x', ancho: 490, max: 13 }, 'De cortesía: ' + e.extras.join(' · ')) : null),
      h(Pie, { key: 5, e: e, logo: p.logo })]);
  }

export {
  Button, Highlight, Kicker, Sello, Polaroid, Visor, SpeakerCard, CartaLoteria, Boleto, AgendaLinea, Contador, PapelPicado, Traza, Calavera, Minerva, Cempasuchil, PanelHUD, TituloGlitch, Hexacinetico, TituloCinetico, FirmaUG, CartelCinetico, CartelLucha, Mascara, CartelSonidero, VentanaMessenger, Reproductor, CartelVapor, Historieta, Rotulo, EVENTO
};
