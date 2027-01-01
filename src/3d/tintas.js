// Tintas de Agave Digital para three.js (valores del tema Noche de tokens.json).
// Las cuatro tintas de la base van en este orden en todos los hexágonos: naranja, rosa, jacaranda, agave.
export const TINTAS = {
  noche: '#0d0b1f',
  nocheRaised: '#1b1738',
  ink: '#ffffff',
  inkMuted: '#c9c2e8',
  jacaranda: '#9e6bff',
  naranja: '#ff9900',
  rosa: '#ff2e93',
  agave: '#2ee6c5',
  cantera: '#e8c9b0',
  // Solo para ediciones (no son tokens de la base):
  amarillo: '#ffe600',
  rojo: '#e8173f',
  hoja: '#1f7a4f',
};

export const CUATRO = [TINTAS.naranja, TINTAS.rosa, TINTAS.jacaranda, TINTAS.agave];

/** Acepta 'tintas' (las cuatro de la base), un color o una lista de colores y devuelve siempre una lista. */
export function listaColores(valor, porDefecto = CUATRO) {
  if (!valor || valor === 'tintas') return porDefecto;
  if (Array.isArray(valor)) return valor.length ? valor : porDefecto;
  return String(valor).split(',').map((c) => c.trim()).filter(Boolean);
}
