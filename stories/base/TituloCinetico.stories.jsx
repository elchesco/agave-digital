import React from 'react';
import { TituloCinetico } from '../../src/index.js';

/** La frase gancho o la fecha en Monoton, la letra de líneas paralelas que hace juego con los hexágonos. */
export default {
  title: "Base/TituloCinetico",
  id: "base-titulocinetico",
  component: TituloCinetico,
  parameters: { layout: 'centered', docs: { description: { component: "La frase gancho o la fecha en Monoton, la letra de líneas paralelas que hace juego con los hexágonos.\n\n- Solo para el gancho (¡ES MAÑANA!), la fecha y números grandes. En mayúsculas.\n- Los signos ¡ y ¿ salen solos en Montserrat, porque Monoton no los trae.\n- `size` en px; `as` cambia la etiqueta." } } },
  args: {"children": "¡ES MAÑANA!", "size": 84},
  argTypes: {"children": {"control": "text", "description": "El gancho o la fecha, en mayúsculas"}, "size": {"control": {"type": "range", "min": 24, "max": 200, "step": 1}}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const Gancho = { name: "Gancho" };
export const Fecha = { name: "Fecha", args: {"children": "JUE 5 NOV · 7:00 PM", "size": 40, "style": {"color": "var(--naranja)"}} };
