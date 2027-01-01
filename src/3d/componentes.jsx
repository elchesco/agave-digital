// Componentes React listos para usar: cada uno es una pieza 3D dentro de <Escena3D>.
import React, { useMemo } from 'react';
import { Escena3D } from './Escena3D.jsx';
import { componer } from './motor.js';
import { insignia } from './piezas/insignia.js';
import { hexCinetico } from './piezas/hexcinetico.js';
import { tunelHex } from './piezas/tunel.js';
import { texto } from './piezas/texto.js';
import { pinata } from './piezas/pinata.js';
import { guirnalda } from './piezas/guirnalda.js';
import { papelPicado } from './piezas/papelpicado.js';
import { nochebuena } from './piezas/nochebuena.js';

const DE_ESCENA = ['aspecto', 'fondo', 'bloom', 'tiempo', 'pausado', 'velocidad', 'camaraLibre', 'descargable', 'nombre', 'etiqueta', 'className', 'style'];

function separar(props) {
  const escena = {}, opciones = {};
  Object.entries(props).forEach(([k, v]) => { if (v === undefined) return; (DE_ESCENA.includes(k) ? escena : opciones)[k] = v; });
  return [escena, opciones];
}

/** La pieza se rearma solo cuando cambian sus opciones (no en cada render). */
function usePieza(fabrica, opciones) {
  const clave = JSON.stringify(opciones);
  return useMemo(() => fabrica(opciones), [clave]); // eslint-disable-line react-hooks/exhaustive-deps
}

function hacer(fabrica, nombreComponente, archivo, etiqueta, porDefecto = {}) {
  function Componente(props) {
    const [escena, opciones] = separar(props);
    const pieza = usePieza(fabrica, opciones);
    return <Escena3D nombre={archivo} etiqueta={etiqueta} {...porDefecto} {...escena} pieza={pieza} />;
  }
  Componente.displayName = nombreComponente;
  return Componente;
}

/** Insignia hexagonal del UG con el logo por ambos lados y canto metálico. */
export const Insignia3D = hacer(insignia, 'Insignia3D', 'agave-insignia-3d', 'Insignia hexagonal del AWS User Group Jalisco en 3D', { aspecto: '1/1' });
/** Los hexágonos concéntricos del logo, en las cuatro tintas, separados en profundidad. */
export const HexCinetico3D = hacer(hexCinetico, 'HexCinetico3D', 'agave-hexcinetico-3d', 'Hexágonos concéntricos en naranja, rosa, jacaranda y agave, moviéndose en 3D', { aspecto: '1/1' });
/** Túnel de anillos hexagonales luminosos que vienen hacia la cámara. */
export const TunelHex3D = hacer(tunelHex, 'TunelHex3D', 'agave-tunel-hex-3d', 'Túnel de hexágonos luminosos en las cuatro tintas');
/** Texto extruido con la fuente real, letra por letra. */
export const Texto3D = hacer(texto, 'Texto3D', 'agave-texto-3d', 'Texto en 3D');
/** Piñata de siete picos con la insignia del UG; se rompe con "¡Dale!". */
export const Pinata3D = hacer(pinata, 'Pinata3D', 'agave-pinata-3d', 'Piñata de siete picos con el logo del UG', { aspecto: '4/5', fondo: 'estrellas' });
/** Serie de foquitos con patrones de parpadeo. */
export const Guirnalda3D = hacer(guirnalda, 'Guirnalda3D', 'agave-guirnalda-3d', 'Serie de foquitos de colores parpadeando', { aspecto: '3/1' });
/** Papel picado que ondea; con `texto` cada bandera lleva una letra recortada. */
export const PapelPicado3D = hacer(papelPicado, 'PapelPicado3D', 'agave-papel-picado-3d', 'Papel picado ondeando', { aspecto: '3/1' });
/** Nochebuena (flor de Pascua) en 3D; hasta cinco en ramo. */
export const Nochebuena3D = hacer(nochebuena, 'Nochebuena3D', 'agave-nochebuena-3d', 'Nochebuena en 3D', { aspecto: '1/1' });

/**
 * Fecha del meetup dentro del túnel de hexágonos (la base cinética, en 3D).
 * `fecha` usa "\n" para partir líneas, por ejemplo "5\nNOV".
 */
export function FechaTunel3D({ fecha = '5 NOV', fuente = 'monoton', velocidadTunel = 420, ...escena }) {
  const pieza = useMemo(() => componer([
    tunelHex({ velocidad: velocidadTunel, brillo: 0.7 }),
    // Fecha en blanco con canto naranja: contrasta con los aros de color sin competir con ellos.
    [texto({ texto: fecha, fuente, tamano: 170, profundidad: 34, colores: ['#ffffff'], canto: '#ff9900', brillo: 0.2, animacion: 'pop', ciclo: 6 }), { z: 260 }],
  ], { encuadre: { ancho: 1000, alto: 1000 }, bloom: 0.5 }), [fecha, fuente, velocidadTunel]);
  return <Escena3D nombre="agave-fecha-tunel-3d" etiqueta={`Fecha ${fecha.replace('\n', ' ')} dentro de un túnel de hexágonos`} aspecto="1/1" {...escena} pieza={pieza} />;
}

/** La escena completa de la edición Posada: foquitos, papel picado, piñata, nochebuenas y un saludo en 3D. */
export function Posada3D({ saludo = '¡Feliz Posada!', logo, texto: letras = 'AWS UG', ...escena }) {
  const pieza = useMemo(() => componer([
    [guirnalda({ focos: 21, ancho: 1340, caida: 110 }), { y: 430 }],
    [papelPicado({ texto: letras }), { y: 300, z: 40 }],
    [pinata({ logo }), { y: 10, escala: 0.62, z: 20 }],
    [nochebuena({ cantidad: 1 }), { x: -520, y: -300, z: 120, escala: 0.85 }],
    [nochebuena({ cantidad: 1, bracteas: '#ff2e93', centro: '#ffe600' }), { x: 540, y: -250, z: 100, escala: 0.62 }],
    [texto({ texto: saludo, fuente: 'lobster', tamano: 120, profundidad: 22, colores: ['#fbe3c2'], canto: '#ff9900', brillo: 0.15, animacion: 'ola' }), { y: -390, z: 80 }],
  ], { encuadre: { ancho: 1400, alto: 1060 }, bloom: 0.45 }), [saludo, logo, letras]);
  return <Escena3D nombre="agave-posada-3d" etiqueta={`Escena de posada en 3D con piñata, papel picado y el saludo ${saludo}`} fondo="estrellas" {...escena} pieza={pieza} />;
}
