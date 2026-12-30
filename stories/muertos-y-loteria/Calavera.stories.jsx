import React from 'react';
import { Calavera } from '../../src/index.js';

/** Calavera de azúcar cibernética: ojos en el hexágono del UG llenos de pétalos de cempasúchil y pupila de agave neón, el agave circuito en la frente, mejillas de talavera rosa y la boca dibujada como un chip. */
export default {
  title: "Muertos y lotería/Calavera",
  id: "muertos-y-loteria-calavera",
  component: Calavera,
  parameters: { layout: 'centered', docs: { description: { component: "Calavera de azúcar cibernética: ojos en el hexágono del UG llenos de pétalos de cempasúchil y pupila de agave neón, el agave circuito en la frente, mejillas de talavera rosa y la boca dibujada como un chip.\n\n- `variante`: `hueso` (cantera, la de siempre), `neon` (contorno agave sobre noche, para piezas oscuras y cyber) o `rosa` (cuerpo rosa mexicano para la zona rosa de la pieza).\n- `glow` le da el brillo neón; úsalo con `neon` y en un solo elemento de la pieza.\n- `size` es el ancho en px. Grande en portadas y cierres; chica como firma junto al logo." } } },
  args: {"variante": "hueso", "glow": false, "size": 180},
  argTypes: {"variante": {"control": "inline-radio", "options": ["hueso", "neon", "rosa"]}, "glow": {"control": "boolean"}, "size": {"control": {"type": "range", "min": 60, "max": 400, "step": 1}}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const Hueso = { name: "Hueso" };
export const Neon = { name: "Neón", args: {"variante": "neon", "glow": true} };
export const Rosa = { name: "Rosa", args: {"variante": "rosa"} };
