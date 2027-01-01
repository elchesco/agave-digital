// Papel picado: banderitas de papel recortado que ondean con el viento. Pueden llevar figuras o letras.
import * as THREE from 'three';
import { TINTAS, listaColores } from '../tintas.js';
import { cargarFuente } from '../fuentes.js';

const PAPEL = [TINTAS.rosa, TINTAS.naranja, TINTAS.agave, TINTAS.jacaranda, TINTAS.rojo];
const PW = 92, PH = 112;

function dibujarBandera(x, w, h, color, figura, letra, font) {
  x.clearRect(0, 0, w, h);
  x.globalCompositeOperation = 'source-over';
  x.fillStyle = color;
  x.beginPath(); x.moveTo(0, 0); x.lineTo(w, 0); x.lineTo(w, h - 20);
  for (let i = 1; i <= 23; i++) x.lineTo(w - i * 8, i % 2 ? h : h - 20);
  x.lineTo(0, h - 20); x.closePath(); x.fill();
  x.globalCompositeOperation = 'destination-out';
  for (let hx = 14; hx < w - 8; hx += 22) { x.beginPath(); x.arc(hx, 20, 4.5, 0, 7); x.fill(); }
  const cx = w / 2, cy = 108;
  if (figura === 'letra') {
    if (letra && letra.trim() && font) {
      const tam = 118;
      const p = font.getPath(letra, 0, 0, tam);
      const bb = p.getBoundingBox();
      const dx = cx - (bb.x1 + bb.x2) / 2, dy = cy - (bb.y1 + bb.y2) / 2;
      const q = font.getPath(letra, dx, dy, tam);
      q.fill = '#000';
      q.draw(x);
    } else if (!letra || !letra.trim()) {
      x.beginPath(); x.arc(cx, cy, 16, 0, 7); x.fill();
    }
  } else if (figura === 'estrella') {
    x.beginPath();
    for (let i = 0; i < 10; i++) { const a = (Math.PI * i) / 5 - Math.PI / 2, r = i % 2 ? 26 : 60; x.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); }
    x.closePath(); x.fill();
  } else {
    x.lineWidth = 12; x.beginPath();
    for (let i = 0; i < 6; i++) { const a = (Math.PI / 3) * i - Math.PI / 2; x.lineTo(cx + 48 * Math.cos(a), cy + 48 * Math.sin(a)); }
    x.closePath(); x.stroke();
    x.beginPath(); x.arc(cx, cy, 14, 0, 7); x.fill();
  }
  [[24, 176], [w - 38, 176], [cx - 7, 180]].forEach((q) => x.fillRect(q[0], q[1], 14, 14));
}

/**
 * @param {object} o
 * @param {number} o.banderas  Cuántas banderitas (si hay texto, una por letra).
 * @param {string} o.texto     Letras recortadas, una por bandera (ej. "AWS UG"). Vacío = figuras.
 * @param {'alternar'|'estrella'|'hexagono'} o.figura  Figura cuando no hay texto.
 * @param {number} o.viento    0 = quieto, 1 = brisa, 2 = ventarrón.
 */
export function papelPicado({ banderas = 9, texto = '', figura = 'alternar', viento = 1, colores = PAPEL } = {}) {
  return (ctx) => {
    const cols = listaColores(colores, PAPEL);
    const letras = texto ? Array.from(texto) : null;
    const n = letras ? letras.length : banderas;
    const objeto = new THREE.Group();
    const sep = 22;
    const total = n * PW + (n - 1) * sep;
    const x0 = -total / 2;
    const medio = total / 2 + 60;
    const cuerdaY = (x) => 56 - 46 * (1 - Math.pow(x / medio, 2));
    const lista = [];
    for (let i = 0; i < n; i++) {
      const geo = new THREE.PlaneGeometry(PW, PH, 6, 8);
      geo.translate(0, -PH / 2, 0);
      const color = cols[i % cols.length];
      const fig = letras ? 'letra' : figura === 'alternar' ? (i % 2 ? 'hexagono' : 'estrella') : figura;
      const tex = ctx.textura(184, 224, (x, w, h) => dibujarBandera(x, w, h, color, fig, letras && letras[i], null));
      const m = new THREE.MeshStandardMaterial({ map: tex, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.9 });
      const malla = new THREE.Mesh(geo, m);
      const x = x0 + i * (PW + sep) + PW / 2;
      malla.position.set(x, cuerdaY(x), 0);
      objeto.add(malla);
      lista.push({ malla, base: Float32Array.from(geo.attributes.position.array), i, tex, color, fig });
    }
    const pts = [];
    for (let x = -medio; x <= medio; x += 40) pts.push(new THREE.Vector3(x, cuerdaY(x) + 2, 0));
    objeto.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 1.6, 5), ctx.mat(0xc9c2e8)));

    const inst = {
      objeto,
      encuadre: { ancho: total + 220, alto: 340 },
      bloom: 0.2,
      poster: 1.3,
      duracion: 6,
      actualizar(t) {
        lista.forEach((f) => {
          const p = f.malla.geometry.attributes.position, a = p.array;
          for (let v = 0; v < a.length; v += 3) {
            const x = f.base[v], y = f.base[v + 1], k = -y / PH;
            a[v + 2] = (Math.sin(t * 3.1 + x * 0.05 + f.i * 1.3) * 9 * k + Math.sin(t * 1.7 + f.i) * 4 * k) * viento;
          }
          p.needsUpdate = true;
          f.malla.geometry.computeVertexNormals();
          f.malla.rotation.z = Math.sin(t * 2.1 + f.i * 0.9) * 0.05 * viento;
          f.malla.rotation.x = Math.sin(t * 1.3 + f.i * 0.6) * 0.18 * viento;
        });
      },
    };

    if (letras) {
      cargarFuente('montserrat').then((font) => {
        if (inst.muerta) return;
        lista.forEach((f) => {
          const c = f.tex.image, x = c.getContext('2d');
          dibujarBandera(x, c.width, c.height, f.color, f.fig, letras[f.i], font);
          f.tex.needsUpdate = true;
        });
        ctx.invalidar();
      }).catch((e) => console.error('[Agave 3D]', e));
    }
    return inst;
  };
}
