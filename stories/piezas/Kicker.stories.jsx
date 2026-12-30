import React from 'react';
import { Kicker } from '../../src/index.js';

/** Etiqueta en mayúsculas espaciadas que sale de una traza de circuito jacaranda: MEETUP DE HALLOWEEN, RECORDATORIO, NUEVO ORGANIZADOR. */
export default {
  title: "Piezas/Kicker",
  id: "piezas-kicker",
  component: Kicker,
  parameters: { layout: 'centered', docs: { description: { component: "Etiqueta en mayúsculas espaciadas que sale de una traza de circuito jacaranda: MEETUP DE HALLOWEEN, RECORDATORIO, NUEVO ORGANIZADOR.\n\n- La traza es la firma: el título \"se conecta\" a la pieza. Quítala con `trace={false}` solo si el kicker va centrado.\n- Con `outline` se encierra en una píldora naranja, sin traza; úsala cuando la etiqueta es un estado (RECORDATORIO, ACTUALIZACIÓN)." } } },
  args: {"children": "Meetup de Halloween", "outline": false, "trace": true},
  argTypes: {"children": {"control": "text"}, "outline": {"control": "boolean", "description": "Píldora para estados"}, "trace": {"control": "boolean", "description": "Traza de circuito"}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const ConTraza = { name: "Con traza" };
export const Estado = { name: "Estado", args: {"children": "Recordatorio", "outline": true} };
