// Hexágono cinético 3D: los anillos concéntricos del logo en las cuatro tintas, separados en profundidad.
import * as THREE from 'three';
import { formaHex, cl, rebote, easeInOut, oscuro } from '../motor.js';
import { listaColores, CUATRO } from '../tintas.js';
import { placaLogo } from './insignia.js';

/**
 * @param {object} o
 * @param {number} o.anillos     Cuántos anillos (6 a 14).
 * @param {'ola'|'escalera'|'respira'|'abanico'} o.movimiento
 * @param {number} o.profundidad Separación máxima entre anillos en z.
 * @param {string} o.logo        Si se pasa, la insignia del UG va al centro.
 */
export function hexCinetico({ anillos = 9, movimiento = 'ola', profundidad = 140, colores = 'tintas', logo, brillo = 0.35 } = {}) {
  return (ctx) => {
    const tintas = listaColores(colores, CUATRO);
    const objeto = new THREE.Group();
    const giro = new THREE.Group();
    objeto.add(giro);
    const paso = 34, ancho = 22;
    const r0 = logo ? 96 : 40;
    const lista = [];
    for (let i = 0; i < anillos; i++) {
      const R = r0 + ancho + i * paso;
      const c = tintas[i % tintas.length];
      const geo = new THREE.ExtrudeGeometry(formaHex(R, R - ancho), { depth: 18, bevelEnabled: true, bevelThickness: 3, bevelSize: 3, bevelSegments: 2, curveSegments: 1 });
      geo.translate(0, 0, -9);
      const m = new THREE.MeshStandardMaterial({ color: oscuro(c, Math.min(0.55, brillo)), emissive: c, emissiveIntensity: brillo, roughness: 0.38, metalness: 0.2 });
      const malla = new THREE.Mesh(geo, m);
      giro.add(malla);
      lista.push({ malla, i, m });
    }
    let placa = null;
    if (logo) {
      placa = placaLogo(ctx, { logo, radio: r0 - 8, grosor: 22 });
      giro.add(placa);
    }
    const Rmax = r0 + ancho + (anillos - 1) * paso;
    return {
      objeto,
      encuadre: { ancho: Rmax * 2.35, alto: Rmax * 2.35 },
      bloom: brillo > 0.5 ? 0.8 : 0.45,
      poster: 2.2,
      duracion: 2 * Math.PI / 1.6,
      actualizar(t) {
        giro.rotation.x = -0.42 + Math.sin(t * 0.5) * 0.08;
        giro.rotation.y = Math.sin(t * 0.35) * 0.45;
        lista.forEach(({ malla, i }) => {
          const entra = rebote(cl((t - i * 0.06) / 0.7));
          malla.scale.setScalar(Math.max(0.001, entra));
          let z = 0, rz = 0;
          if (movimiento === 'ola') z = Math.sin(t * 1.6 - i * 0.55) * profundidad * 0.5;
          else if (movimiento === 'escalera') z = (anillos - i) * profundidad / anillos * 1.6 - profundidad * 0.8;
          else if (movimiento === 'respira') { const k = easeInOut(0.5 + 0.5 * Math.sin(t * 1.6)); z = (anillos - i) / anillos * profundidad * 1.8 * k - profundidad * 0.6; }
          else if (movimiento === 'abanico') rz = Math.sin(t * 1.2 - i * 0.35) * 0.35;
          malla.position.z = z;
          malla.rotation.z = rz;
        });
        if (placa) {
          placa.position.z = movimiento === 'escalera' ? profundidad * 0.9 : 30 + Math.sin(t * 1.6 + 0.6) * profundidad * 0.3;
          placa.rotation.y = Math.sin(t * 0.9) * 0.3;
          placa.scale.setScalar(Math.max(0.001, rebote(cl((t - 0.3) / 0.8))));
        }
      },
    };
  };
}
