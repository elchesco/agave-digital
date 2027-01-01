// Fuentes para texto 3D. opentype.js lee el WOFF y cada glifo se vuelve una extrusión de three.js.
// Las tres fuentes vienen con el paquete (licencia OFL, ver fuentes/OFL-*.txt).
import * as THREE from 'three';
import { parse } from 'opentype.js';
import monoton from './fuentes/monoton.woff?url';
import montserrat from './fuentes/montserrat-800.woff?url';
import lobster from './fuentes/lobster.woff?url';

export const FUENTES = { monoton, montserrat, lobster };

const cache = new Map();

/** Carga una fuente por nombre ('monoton', 'montserrat', 'lobster') o por URL de un .woff/.ttf/.otf. */
export function cargarFuente(nombre = 'montserrat') {
  const url = FUENTES[nombre] || nombre;
  if (!cache.has(url)) {
    cache.set(url, fetch(url)
      .then((r) => { if (!r.ok) throw new Error(`No se pudo cargar la fuente ${nombre} (${r.status})`); return r.arrayBuffer(); })
      .then((buf) => parse(buf)));
  }
  return cache.get(url);
}

/** Convierte un path de opentype.js en una geometría extruida (y invertida: en opentype la y crece hacia abajo). */
export function geometriaGlifo(path, profundidad, { curvas = 8, bisel = true } = {}) {
  const sp = new THREE.ShapePath();
  path.commands.forEach((c) => {
    if (c.type === 'M') sp.moveTo(c.x, -c.y);
    else if (c.type === 'L') sp.lineTo(c.x, -c.y);
    else if (c.type === 'Q') sp.quadraticCurveTo(c.x1, -c.y1, c.x, -c.y);
    else if (c.type === 'C') sp.bezierCurveTo(c.x1, -c.y1, c.x2, -c.y2, c.x, -c.y);
  });
  const formas = sp.toShapes(false);
  if (!formas.length) return null;
  return new THREE.ExtrudeGeometry(formas, {
    depth: profundidad,
    curveSegments: curvas,
    bevelEnabled: bisel,
    bevelThickness: profundidad * 0.18,
    bevelSize: Math.max(1, profundidad * 0.09),
    bevelSegments: 2,
  });
}

/**
 * Arma una línea de texto 3D letra por letra. Cada letra queda en su propio grupo, centrada en su
 * caja, para poder animarla sola. Devuelve { grupo, letras, ancho, alto }.
 */
export function lineaTexto(font, texto, { tamano, profundidad, material }) {
  const grupo = new THREE.Group();
  const letras = [];
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  font.forEachGlyph(texto, 0, 0, tamano, { kerning: true }, (glifo, gx, gy, fs) => {
    const path = glifo.getPath(gx, gy, fs);
    if (!path.commands.length) return;
    const geo = geometriaGlifo(path, profundidad);
    if (!geo) return;
    geo.computeBoundingBox();
    const bb = geo.boundingBox;
    const x0 = bb.min.x, x1 = bb.max.x, y0 = bb.min.y, y1 = bb.max.y;
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    geo.translate(-cx, -cy, -profundidad / 2);
    const mats = material(letras.length);
    const malla = new THREE.Mesh(geo, mats);
    const porta = new THREE.Group();
    porta.position.set(cx, cy, 0);
    porta.add(malla);
    grupo.add(porta);
    letras.push({ porta, malla, mats, base: porta.position.clone() });
    minX = Math.min(minX, x0); maxX = Math.max(maxX, x1);
    minY = Math.min(minY, y0); maxY = Math.max(maxY, y1);
  });
  if (!letras.length) return { grupo, letras, ancho: 0, alto: 0 };
  const mx = (minX + maxX) / 2, my = (minY + maxY) / 2;
  letras.forEach((l) => { l.porta.position.x -= mx; l.porta.position.y -= my; l.base.copy(l.porta.position); });
  return { grupo, letras, ancho: maxX - minX, alto: maxY - minY };
}
