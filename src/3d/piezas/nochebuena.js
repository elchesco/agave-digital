// Nochebuena (flor de Pascua, planta mexicana): hojas verdes, brácteas rojas, centro rosa y ciatios amarillos.
import * as THREE from 'three';
import { cl, rebote } from '../motor.js';
import { TINTAS } from '../tintas.js';

function geoPetalo(L, W, copa, rizo) {
  const nu = 14, nv = 8, pos = [], idx = [];
  for (let i = 0; i <= nu; i++) {
    const u = i / nu;
    const w = W * Math.pow(u < 0.38 ? u / 0.38 : (1 - u) / 0.62, 0.72);
    for (let j = 0; j <= nv; j++) { const v = (j / nv) * 2 - 1; pos.push(v * w, u * L, copa * v * v * (w / W) * 12 + rizo * u * u * L * 0.18); }
  }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Una flor completa (grupo de three.js) con los colores dados. */
export function florNochebuena(ctx, { bracteas = TINTAS.rojo, centro = TINTAS.rosa, hojas = TINTAS.hoja } = {}) {
  const G = { hoja: geoPetalo(150, 40, 1, -0.4), roja: geoPetalo(122, 34, 1.2, -0.2), rosa: geoPetalo(78, 24, 1.4, 0.3) };
  const M = {
    hoja: ctx.mat(hojas, { side: THREE.DoubleSide, roughness: 0.55 }),
    roja: ctx.mat(bracteas, { side: THREE.DoubleSide, roughness: 0.5 }),
    rosa: ctx.mat(centro, { side: THREE.DoubleSide, roughness: 0.5 }),
    amarillo: ctx.mat(TINTAS.amarillo, { roughness: 0.4, emissive: 0x332200 }),
    verde: ctx.mat(0x4caf50, { roughness: 0.5 }),
  };
  const g = new THREE.Group();
  const anillo = (geo, m, n, desfase, inclina, z) => {
    for (let k = 0; k < n; k++) {
      const a = new THREE.Group(); a.rotation.z = desfase + (k * 2 * Math.PI) / n;
      const p = new THREE.Mesh(geo, m); p.rotation.x = -inclina; p.position.z = z; a.add(p); g.add(a);
    }
  };
  anillo(G.hoja, M.hoja, 5, Math.PI / 5, 0.15, -6);
  anillo(G.roja, M.roja, 6, 0, 0.28, 0);
  anillo(G.rosa, M.rosa, 6, Math.PI / 6, 0.55, 6);
  const bola = new THREE.SphereGeometry(7, 12, 10);
  for (let k = 0; k < 7; k++) { const a = (k * 2 * Math.PI) / 7; const s = new THREE.Mesh(bola, k % 2 ? M.amarillo : M.verde); s.position.set(13 * Math.cos(a), 13 * Math.sin(a), 16); g.add(s); }
  const c = new THREE.Mesh(bola, M.amarillo); c.position.z = 18; g.add(c);
  return g;
}

const RAMO = [[0, 0, 1, 0], [-205, -95, 0.78, 0.35], [200, -110, 0.7, 0.6], [-125, 165, 0.62, 0.8], [150, 155, 0.58, 1.0]];

/**
 * @param {object} o
 * @param {number} o.cantidad  1 a 5 flores en ramo.
 * @param {string} o.bracteas  Color de las brácteas (las "hojas" rojas).
 * @param {string} o.centro    Color de la corona interior.
 * @param {number} o.giro      Velocidad de giro.
 */
export function nochebuena({ cantidad = 1, bracteas = TINTAS.rojo, centro = TINTAS.rosa, hojas = TINTAS.hoja, giro = 0.12 } = {}) {
  return (ctx) => {
    const objeto = new THREE.Group();
    const flores = RAMO.slice(0, Math.max(1, Math.min(5, cantidad))).map(([x, y, s, t0], i) => {
      const f = florNochebuena(ctx, { bracteas, centro, hojas });
      f.position.set(x, y, i ? -40 - i * 10 : 40);
      objeto.add(f);
      return { f, s, t0, inclina: 0.35 + (i % 3) * 0.1 };
    });
    const grande = cantidad > 1;
    return {
      objeto,
      encuadre: grande ? { ancho: 820, alto: 660 } : { ancho: 540, alto: 540 },
      bloom: 0.2,
      poster: 2,
      duracion: 8,
      actualizar(t) {
        flores.forEach(({ f, s, t0, inclina }) => {
          const q = cl((t - t0 * 0.6) / 0.8);
          f.scale.setScalar(Math.max(0.001, s * (q > 0 ? rebote(q) : 0)));
          f.rotation.set(-inclina, Math.sin(t * 0.7 + t0 * 3) * 0.25, t * giro + t0);
          f.visible = q > 0;
        });
      },
    };
  };
}
