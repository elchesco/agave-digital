import React from 'react';
import { Traza } from '../../src/index.js';

/** Divisor de circuito: dos trazas jacaranda con pads naranja que se encuentran en el agave circuito. Con `variante="senda"` se vuelve una senda de pétalos de cempasúchil que llega a una flor. */
export default {
  title: "Piezas/Traza",
  id: "piezas-traza",
  component: Traza,
  parameters: { layout: 'padded', docs: { description: { component: "Divisor de circuito: dos trazas jacaranda con pads naranja que se encuentran en el agave circuito. Con `variante=\"senda\"` se vuelve una senda de pétalos de cempasúchil que llega a una flor.\n\n- Separa secciones en slides, posts largos y el playbook. Con texto (`children`) el agave va seguido de una etiqueta: AGENDA, SPONSORS.\n- La senda es para octubre y noviembre, o para cerrar una pieza de recap.\n- Siempre a todo el ancho del contenedor." } } },
  args: {"variante": "circuito"},
  argTypes: {"variante": {"control": "inline-radio", "options": ["circuito", "senda"]}, "children": {"control": "text", "description": "Etiqueta opcional"}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
  decorators: [(Story) => <div style={{ width: 820 }}><Story /></div>],
};

export const Circuito = { name: "Circuito" };
export const ConEtiqueta = { name: "Con etiqueta", args: {"children": "Agenda"} };
export const SendaDeCempasuchil = { name: "Senda de cempasúchil", args: {"variante": "senda"} };
