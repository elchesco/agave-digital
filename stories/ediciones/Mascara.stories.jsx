import React from 'react';
import { Mascara } from '../../src/index.js';

/** Máscara de luchador inventada para los speakers: rosa, jacaranda, agave o naranja, con circuito, hexágono o calavera en la frente. */
export default {
  title: "Ediciones/Mascara",
  id: "ediciones-mascara",
  component: Mascara,
  parameters: { layout: 'centered', docs: { description: { component: "Máscara de luchador inventada para los speakers: rosa, jacaranda, agave o naranja, con circuito, hexágono o calavera en la frente.\n\n- Nunca copies la máscara de un luchador real. Combina `tono` y `motivo` para que cada speaker tenga la suya y repítela cuando vuelva." } } },
  args: {"tono": "rosa", "motivo": "circuito", "size": 150},
  argTypes: {"tono": {"control": "select", "options": ["rosa", "jacaranda", "agave", "naranja"]}, "motivo": {"control": "inline-radio", "options": ["circuito", "hexagono", "calavera"]}, "size": {"control": {"type": "range", "min": 60, "max": 300, "step": 1}}, "nombre": {"control": "text", "description": "Para el texto alternativo"}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
  decorators: [(Story) => <div style={{ background: '#ffe600', padding: 32, borderRadius: 12 }}><Story /></div>],
};

export const Circuito = { name: "Circuito" };
export const Hexagono = { name: "Hexágono", args: {"tono": "jacaranda", "motivo": "hexagono"} };
export const Calavera = { name: "Calavera", args: {"tono": "agave", "motivo": "calavera"} };
