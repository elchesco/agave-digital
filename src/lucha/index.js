// Arte horneado de la edición Lucha: se regenera con scripts/lucha/hornear.mjs.
const img = import.meta.glob('./*.webp', { eager: true, query: '?url', import: 'default' });
import arena from './arena.svg?url';

export const ARENA = arena;
export const BICHO = img['./bicho.webp'];
/** lado: 'izq' (puño arriba) o 'der' (brazos cruzados). */
export const luchador = (lado, tono, motivo) => img[`./${lado}-${tono}-${motivo}.webp`];
export const mascara = (tono, motivo) => img[`./mascara-${tono}-${motivo}.webp`];
