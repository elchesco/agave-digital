import React from 'react';
import { PapelPicado } from '../../src/index.js';

/** Una tira de papel picado colgando de un hilo: cada bandera recortada con una calavera, el hexágono del UG o una letra. */
export default {
  title: "Muertos y lotería/PapelPicado",
  id: "muertos-y-loteria-papelpicado",
  component: PapelPicado,
  parameters: { layout: 'padded', docs: { description: { component: "Una tira de papel picado colgando de un hilo: cada bandera recortada con una calavera, el hexágono del UG o una letra.\n\n- `texto=\"¡ES HOY!\"` recorta una letra por bandera; los espacios dejan un hueco. Hasta nueve letras.\n- Sin texto, `motivo` elige el recorte: `calavera` (por defecto) o `hexagono`. `banderas` dice cuántas (por defecto 6), `caida` cuánto cuelga el hilo y `viento={false}` las deja derechas.\n- Los colores rotan rosa, naranja, agave, jacaranda y cantera; `tonos` cambia el orden o limita la paleta.\n- Va arriba de la pieza, de orilla a orilla. Uno por pieza." } } },
  args: {"texto": "¡ES HOY!", "caida": 14, "viento": true},
  argTypes: {"texto": {"control": "text", "description": "Una letra por bandera"}, "motivo": {"control": "inline-radio", "options": ["calavera", "hexagono"]}, "banderas": {"control": {"type": "range", "min": 2, "max": 12, "step": 1}}, "caida": {"control": {"type": "range", "min": 0, "max": 40, "step": 1}}, "viento": {"control": "boolean"}, "tonos": {"control": "check", "options": ["rosa", "naranja", "agave", "jacaranda", "cantera"]}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const ConLetras = { name: "Con letras" };
export const Calaveras = { name: "Calaveras", args: {"texto": "", "banderas": 9, "caida": 22} };
export const Hexagonos = { name: "Hexágonos", args: {"texto": "", "banderas": 7, "motivo": "hexagono", "tonos": ["agave", "jacaranda"]} };
