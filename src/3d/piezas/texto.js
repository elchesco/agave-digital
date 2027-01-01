// Texto 3D: cada letra es una extrusión de la fuente real, con cara de color y canto de otro.
import * as THREE from 'three';
import { cargarFuente, lineaTexto } from '../fuentes.js';
import { listaColores } from '../tintas.js';
import { cl, easeOut, easeInOut, rebote, oscuro } from '../motor.js';

/**
 * @param {object} o
 * @param {string} o.texto            Texto; "\n" parte líneas.
 * @param {'monoton'|'montserrat'|'lobster'|string} o.fuente  Nombre o URL de un .woff.
 * @param {number} o.tamano           Alto de la letra en unidades de escena (~px).
 * @param {number} o.profundidad      Grosor de la extrusión.
 * @param {'tintas'|string|string[]} o.colores  Color de cara por letra (se repite).
 * @param {string} o.canto            Color del canto.
 * @param {number} o.brillo           Emisión de la cara (0 = sin brillo; con 0.6 o más prende el bloom).
 * @param {'pop'|'ola'|'giro'|'ninguna'} o.animacion
 * @param {number} o.ciclo            Segundos que dura una vuelta de la animación.
 */
export function texto({
  texto: contenido = '5 NOV',
  fuente = 'monoton',
  tamano = 160,
  profundidad = 24,
  colores = 'tintas',
  canto = '#ffffff',
  brillo = 0.45,
  animacion = 'pop',
  ciclo = 5,
  interlineado = 1.15,
} = {}) {
  return (ctx) => {
    const objeto = new THREE.Group();
    const caras = listaColores(colores);
    let letras = [];
    const inst = {
      objeto,
      encuadre: { ancho: tamano * Math.max(4, contenido.length * 0.7), alto: tamano * 2.2 },
      bloom: brillo > 0.3 ? 0.55 : 0.3,
      poster: animacion === 'pop' ? 2 : 1.2,
      duracion: ciclo,
      actualizar(t) {
        const n = letras.length;
        if (!n) return;
        const paso = Math.min(0.06, 1.1 / n);
        const local = ((t % ciclo) + ciclo) % ciclo;
        letras.forEach((l, i) => {
          const p = l.porta;
          p.position.copy(l.base);
          p.rotation.set(0, 0, 0);
          p.scale.setScalar(1);
          let alfa = 1;
          if (animacion === 'pop') {
            const q = cl((local - 0.15 - i * paso) / 0.55);
            const fuera = cl((local - (ciclo - 0.75) - i * paso * 0.4) / 0.3);
            const e = rebote(q);
            p.scale.setScalar(Math.max(0.001, q > 0 ? 0.2 + 0.8 * e : 0.001));
            p.rotation.x = (1 - easeOut(q)) * -1.6 + fuera * 1.2;
            p.rotation.y = (1 - easeOut(q)) * 0.6;
            p.position.z += (1 - easeOut(q)) * -tamano * 1.6 + fuera * tamano * 2;
            alfa = q > 0 ? 1 - fuera : 0;
          } else if (animacion === 'ola') {
            const w = Math.sin(t * 3 - i * 0.55);
            p.position.y += w * tamano * 0.08;
            p.position.z += w * tamano * 0.12;
            p.rotation.x = Math.cos(t * 3 - i * 0.55) * 0.28;
          } else if (animacion === 'giro') {
            const q = easeInOut(cl((local - 0.3 - i * paso * 1.4) / 1.1));
            p.rotation.y = q * Math.PI * 2;
            p.position.z += Math.sin(q * Math.PI) * tamano * 0.5;
          }
          l.mats.forEach((m) => { m.opacity = alfa; });
          p.visible = alfa > 0.002;
        });
        objeto.rotation.y = Math.sin(t * 0.6) * 0.07;
        objeto.rotation.x = Math.sin(t * 0.45) * 0.05;
      },
    };

    cargarFuente(fuente).then((font) => {
      if (inst.muerta) return;
      const lineas = String(contenido).split('\n');
      const altoLinea = tamano * interlineado;
      let ancho = 0;
      let cuenta = 0;
      const hechas = lineas.map((linea) => {
        const r = lineaTexto(font, linea, {
          tamano,
          profundidad,
          material: () => {
            const c = caras[cuenta++ % caras.length];
            return [
              new THREE.MeshStandardMaterial({ color: oscuro(c, Math.min(0.7, brillo * 0.8)), emissive: c, emissiveIntensity: brillo, roughness: 0.35, metalness: 0.15, transparent: true }),
              new THREE.MeshStandardMaterial({ color: canto, roughness: 0.5, metalness: 0.1, transparent: true }),
            ];
          },
        });
        ancho = Math.max(ancho, r.ancho);
        return r;
      });
      hechas.forEach((r, i) => {
        r.grupo.position.y = ((lineas.length - 1) / 2 - i) * altoLinea;
        r.letras.forEach((l) => { l.base.y += r.grupo.position.y; l.porta.position.y = l.base.y; objeto.add(l.porta); });
        letras = letras.concat(r.letras);
      });
      inst.encuadre = { ancho: Math.max(ancho * 1.18, tamano * 2), alto: lineas.length * altoLinea + tamano * 0.9 };
      ctx.reencuadrar();
    }).catch((e) => console.error('[Agave 3D]', e));

    return inst;
  };
}
