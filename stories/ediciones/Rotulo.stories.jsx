import React from 'react';
import { Rotulo } from '../../src/index.js';

/** Edición rótulo de taquería: letrero pintado a mano con el gancho, "abierto desde las" la hora, y el contenido del meetup como menú a $0. */
export default {
  title: "Ediciones/Rotulo",
  id: "ediciones-rotulo",
  component: Rotulo,
  parameters: { layout: 'centered', docs: { description: { component: "Edición rótulo de taquería: letrero pintado a mano con el gancho, \"abierto desde las\" la hora, y el contenido del meetup como menú a $0.\n\n- Recibe `evento`. El menú sale de los temas de los speakers y los extras; `menu` lo reemplaza (hasta 5 renglones).\n- Va bien en eventos con comida." } } },
  args: {"escala": 0.75},
  argTypes: {"evento": {"control": "object", "description": "Datos del meetup. Lo que no pongas sale de EVENTO (el ejemplo)."}, "escala": {"control": {"type": "range", "min": 0.3, "max": 2, "step": 0.05}, "description": "1 = 540×675, que se exporta a 1080×1350"}, "logo": {"control": "text", "description": "URL del logo del UG"}, "barra": {"control": "boolean", "description": "Barra de cuatro tintas abajo"}, "menu": {"control": "object", "description": "Hasta 5 renglones"}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const MenuDelDia = { name: "Menú del día" };
