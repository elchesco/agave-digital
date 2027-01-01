// Túnel de hexágonos: anillos luminosos en las cuatro tintas que vienen desde el fondo hacia la cámara.
import * as THREE from 'three';
import { formaHex, cl, oscuro } from '../motor.js';
import { listaColores, CUATRO } from '../tintas.js';

/**
 * @param {object} o
 * @param {number} o.velocidad  Unidades por segundo (300 = paseo, 900 = hiperespacio).
 * @param {number} o.anillos    Anillos en el túnel.
 * @param {number} o.grosor     Ancho del aro.
 * @param {number} o.giro       Cuánto se tuerce el túnel (0 = recto).
 * @param {number} o.brillo     Emisión de los aros.
 */
export function tunelHex({ velocidad = 420, anillos = 18, grosor = 16, giro = 0.5, brillo = 0.9, colores = 'tintas' } = {}) {
  return (ctx) => {
    const tintas = listaColores(colores, CUATRO);
    const objeto = new THREE.Group();
    const R = 430, sep = 200, largo = anillos * sep;
    const geo = new THREE.ExtrudeGeometry(formaHex(R, R - grosor), { depth: 14, bevelEnabled: true, bevelThickness: 2, bevelSize: 2, bevelSegments: 1, curveSegments: 1 });
    const lista = [];
    for (let i = 0; i < anillos; i++) {
      const c = tintas[i % tintas.length];
      const m = new THREE.MeshStandardMaterial({ color: oscuro(c, 0.55), emissive: c, emissiveIntensity: brillo, roughness: 0.4, transparent: true, depthWrite: false });
      const malla = new THREE.Mesh(i ? geo.clone() : geo, m);
      objeto.add(malla);
      lista.push({ malla, m, i });
    }
    return {
      objeto,
      encuadre: { ancho: 1000, alto: 1000 },
      bloom: 0.55,
      poster: 1.5,
      duracion: largo / velocidad,
      actualizar(t) {
        const cerca = ctx.camera.position.z * 0.22;
        const lejos = cerca - largo;
        lista.forEach(({ malla, m, i }) => {
          const z = lejos + ((i * sep + t * velocidad) % largo);
          malla.position.z = z;
          malla.rotation.z = z * 0.0004 * giro + t * 0.15 * giro;
          const aparece = cl((z - lejos) / 900);
          const sale = cl((cerca - z) / 450);
          m.opacity = aparece * sale;
          malla.visible = m.opacity > 0.01;
        });
      },
    };
  };
}
