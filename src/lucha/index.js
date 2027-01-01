// Arte horneado de la edición Lucha: se regenera con npm run personajes.
const img = import.meta.glob('./*.webp', { eager: true, query: '?url', import: 'default' });
import arena from './arena.svg?url';

export const ARENA = arena;
export const BICHO = img['./bicho.webp'];
/** Capas de un luchador, de atrás hacia adelante. lado: 'izq' (puño arriba) o 'der' (brazos cruzados). */
export const luchador = (lado, { tono, motivo, cuerpo, piel, trenza }) => [
  img[`./${lado}-${cuerpo}-${tono}-${motivo}.webp`],
  img[`./piel-${lado}-${cuerpo}-${piel}.webp`],
  trenza && img[`./trenza-${lado}-${cuerpo}.webp`],
].filter(Boolean);
export const mascara = (tono, motivo, piel) => [img[`./mascara-${tono}-${motivo}.webp`], img[`./mascara-piel-${piel}.webp`]];
