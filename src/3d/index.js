// Agave Digital 3D. Se importa aparte para no cargar three.js donde no se usa:
//   import { Pinata3D } from 'agave-digital/3d';
export { Escena3D } from './Escena3D.jsx';
export { Insignia3D, HexCinetico3D, TunelHex3D, Texto3D, Pinata3D, Guirnalda3D, PapelPicado3D, Nochebuena3D, FechaTunel3D, Posada3D } from './componentes.jsx';
export { crearMotor, componer, formaHex, azar, cl, lerp, easeOut, easeInOut, rebote } from './motor.js';
export { TINTAS, CUATRO } from './tintas.js';
export { cargarFuente, FUENTES } from './fuentes.js';
export { insignia } from './piezas/insignia.js';
export { hexCinetico } from './piezas/hexcinetico.js';
export { tunelHex } from './piezas/tunel.js';
export { texto } from './piezas/texto.js';
export { pinata } from './piezas/pinata.js';
export { guirnalda } from './piezas/guirnalda.js';
export { papelPicado } from './piezas/papelpicado.js';
export { nochebuena } from './piezas/nochebuena.js';
