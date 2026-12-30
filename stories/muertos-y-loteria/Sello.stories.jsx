import React from 'react';
import { Sello } from '../../src/index.js';

/** Sello de hule circular con tinta corrida: el nombre del UG corre por el anillo y al centro va un mensaje escrito a mano. */
export default {
  title: "Muertos y lotería/Sello",
  id: "muertos-y-loteria-sello",
  component: Sello,
  parameters: { layout: 'centered', docs: { description: { component: "Sello de hule circular con tinta corrida: el nombre del UG corre por el anillo y al centro va un mensaje escrito a mano.\n\n- Úsalo encima de una foto o de un título para marcar el momento: ¡ES HOY!, CUPO LLENO, NUEVO ORGANIZADOR, ¡GRACIAS!\n- `centro` acepta `\\n` para dos líneas; el tamaño se ajusta solo a la línea más larga. `sub` agrega una línea corta debajo (la hora, la fecha).\n- `tono`: `naranja`, `rosa`, `jacaranda`, `agave` o `cantera`. `rotate` entre -15° y 15°; `seed` cambia cómo se corre la tinta, para que dos sellos en la misma pieza no se vean iguales.\n- Uno por pieza. No lo uses como logo." } } },
  args: {"centro": "¡Es hoy!", "sub": "7:00 PM", "tono": "naranja", "rotate": -12, "seed": 7, "size": 180},
  argTypes: {"centro": {"control": "text", "description": "Acepta \\n para dos líneas"}, "sub": {"control": "text"}, "anillo": {"control": "text"}, "tono": {"control": "select", "options": ["naranja", "rosa", "jacaranda", "agave", "cantera"]}, "rotate": {"control": {"type": "range", "min": -30, "max": 30, "step": 1}}, "seed": {"control": {"type": "range", "min": 1, "max": 40, "step": 1}, "description": "Cambia cómo se corre la tinta"}, "size": {"control": {"type": "range", "min": 100, "max": 320, "step": 1}}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const EsHoy = { name: "Es hoy" };
export const NuevoOrganizador = { name: "Nuevo organizador", args: {"centro": "Nuevo\norganizador", "sub": "", "tono": "jacaranda", "rotate": 8, "seed": 11} };
export const DiaDeMuertos = { name: "Día de Muertos", args: {"centro": "Día de\nMuertos", "sub": "2 NOV", "tono": "rosa", "rotate": -4, "seed": 3} };
