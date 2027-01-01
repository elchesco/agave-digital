// Serie de foquitos colgando de un cable, con patrones de parpadeo.
import * as THREE from 'three';
import { oscuro } from '../motor.js';
import { TINTAS, listaColores } from '../tintas.js';

const SERIE = [TINTAS.naranja, TINTAS.rosa, TINTAS.jacaranda, TINTAS.agave, TINTAS.amarillo];

/**
 * @param {object} o
 * @param {number} o.focos      Cuántos foquitos.
 * @param {number} o.ancho      Largo del cable.
 * @param {number} o.caida      Cuánto cuelga el cable al centro.
 * @param {'alternado'|'persecucion'|'aleatorio'|'respira'|'fijo'} o.patron
 * @param {number} o.velocidad  Multiplica la velocidad del patrón.
 */
export function guirnalda({ focos = 19, ancho = 1200, caida = 120, patron = 'alternado', velocidad = 1, colores = SERIE } = {}) {
  return (ctx) => {
    const cols = listaColores(colores, SERIE);
    const objeto = new THREE.Group();
    const medio = ancho / 2;
    const y0 = caida / 2 + 20;
    const cableY = (x) => y0 - caida * (1 - Math.pow(x / medio, 2));
    const cableZ = (x) => 40 * Math.sin(x / 160);
    const pts = [];
    for (let x = -medio - 60; x <= medio + 60; x += 30) pts.push(new THREE.Vector3(x, cableY(x), cableZ(x)));
    objeto.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, 3, 6), ctx.mat(0x11624f, { roughness: 0.8 })));
    const geoSoquet = new THREE.CylinderGeometry(6, 7, 12, 12);
    const geoVidrio = new THREE.SphereGeometry(12, 20, 14);
    const matSoquet = ctx.mat(0x11624f);
    const lista = [];
    const sep = focos > 1 ? (ancho - 40) / (focos - 1) : 0;
    for (let i = 0; i < focos; i++) {
      const x = -medio + 20 + i * sep;
      const g = new THREE.Group();
      g.position.set(x, cableY(x), cableZ(x));
      g.rotation.z = Math.atan(cableY(x + 1) - cableY(x)) * 0.9;
      const soquet = new THREE.Mesh(geoSoquet, matSoquet); soquet.position.y = -8; g.add(soquet);
      const c = cols[i % cols.length];
      const m = new THREE.MeshStandardMaterial({ color: oscuro(c, 0.55), emissive: c, emissiveIntensity: 1, roughness: 0.25, metalness: 0, transparent: true, opacity: 0.95 });
      const vidrio = new THREE.Mesh(geoVidrio, m); vidrio.scale.set(1, 1.5, 1); vidrio.position.y = -30; g.add(vidrio);
      objeto.add(g);
      lista.push({ g, m, i });
    }
    const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
    return {
      objeto,
      encuadre: { ancho: ancho + 140, alto: caida + 260 },
      bloom: 0.9,
      poster: 1.1,
      duracion: 6,
      actualizar(t) {
        const tt = t * velocidad;
        const paso = Math.floor(tt / 0.2);
        lista.forEach(({ g, m, i }) => {
          let k;
          if (patron === 'persecucion') k = Math.pow(Math.max(0, Math.cos(tt * 4 - i * 0.6)), 4);
          else if (patron === 'aleatorio') k = hash(i, Math.floor(tt / 0.35)) > 0.35 ? 1 : 0;
          else if (patron === 'respira') k = 0.5 + 0.5 * Math.sin(tt * 2 + i * 0.3);
          else if (patron === 'fijo') k = 1;
          else k = (paso + i) % 3 !== 0 ? 1 : 0;
          m.emissiveIntensity = 0.1 + 2.3 * k;
          m.opacity = 0.6 + 0.37 * k;
          g.rotation.x = Math.sin(t * 1.4 + i * 0.7) * 0.08;
        });
      },
    };
  };
}
