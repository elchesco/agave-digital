import React from 'react';
import { Contador } from '../../src/index.js';

/** Cuenta regresiva con cada dígito en un azulejo de talavera `cantera` con pixeles `agave` y `jacaranda` en las orillas. */
export default {
  title: "Piezas/Contador",
  id: "piezas-contador",
  component: Contador,
  parameters: { layout: 'centered', docs: { description: { component: "Cuenta regresiva con cada dígito en un azulejo de talavera `cantera` con pixeles `agave` y `jacaranda` en las orillas.\n\n- Para \"Faltan 03 días\", \"Empezamos a las 7\". `valor` se parte en dígitos; usa dos dígitos para días (\"03\").\n- `etiqueta` va arriba en naranja y `unidad` abajo en `ink-muted`.\n- Uno por pieza; acompáñalo de un título corto, no de otra cifra." } } },
  args: {"etiqueta": "Faltan", "valor": "03", "unidad": "días"},
  argTypes: {"valor": {"control": "text"}, "etiqueta": {"control": "text"}, "unidad": {"control": "text"}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const Dias = { name: "Días" };
export const Hora = { name: "Hora", args: {"etiqueta": "Empezamos a las", "valor": "7", "unidad": "PM"} };
