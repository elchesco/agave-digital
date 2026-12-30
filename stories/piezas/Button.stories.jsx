import React from 'react';
import { Button } from '../../src/index.js';

/** Botón CTA en píldora con un bloque jacaranda desfasado detrás, como impresión fuera de registro, y una flecha hecha de cinco pixeles de talavera. */
export default {
  title: "Piezas/Button",
  id: "piezas-button",
  component: Button,
  parameters: { layout: 'centered', docs: { description: { component: "Botón CTA en píldora con un bloque jacaranda desfasado detrás, como impresión fuera de registro, y una flecha hecha de cinco pixeles de talavera.\n\n- `primary`: naranja con `on-naranja`; uno por pieza y nunca junto a otro bloque naranja grande. Al pasar el cursor se \"imprime\": baja hacia su sombra.\n- `ghost`: borde `jacaranda` para una acción secundaria; la flecha toma el jacaranda.\n- `arrow={false}` quita la flecha cuando el botón es solo un ícono o va dentro de un texto.\n- El texto dice exactamente qué hacer, en dos a cuatro palabras." } } },
  args: {"children": "Regístrate en Meetup.com", "variant": "primary", "arrow": true},
  argTypes: {"children": {"control": "text"}, "variant": {"control": "inline-radio", "options": ["primary", "ghost"]}, "arrow": {"control": "boolean", "description": "Flecha de pixeles"}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const Primario = { name: "Primario" };
export const Fantasma = { name: "Fantasma", args: {"children": "Mándanos DM", "variant": "ghost"} };
