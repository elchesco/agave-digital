import React from 'react';
import { Cempasuchil } from '../../src/index.js';

/** La flor de cempasúchil en tres anillos de pétalos naranja con centro rosa. */
export default {
  title: "Muertos y lotería/Cempasuchil",
  id: "muertos-y-loteria-cempasuchil",
  component: Cempasuchil,
  parameters: { layout: 'centered', docs: { description: { component: "La flor de cempasúchil en tres anillos de pétalos naranja con centro rosa.\n\n- Úsala en grupos de tamaños distintos (88, 64, 44, 30) y girada, como flores sueltas sobre una ofrenda; nunca una sola flor perdida.\n- `glow` para la flor principal del grupo.\n- Para un camino de pétalos usa `Traza` con `variante=\"senda\"`." } } },
  args: {"size": 88, "rotate": 0, "glow": true},
  argTypes: {"size": {"control": {"type": "range", "min": 20, "max": 240, "step": 1}}, "rotate": {"control": {"type": "range", "min": -180, "max": 180, "step": 1}}, "glow": {"control": "boolean"}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const Flor = { name: "Flor" };
export const Ramo = { name: "Ramo", render: () => <div className="ag-demo"><Cempasuchil size={88} glow /><Cempasuchil size={64} rotate={12} /><Cempasuchil size={44} rotate={30} /><Cempasuchil size={30} /></div> };
