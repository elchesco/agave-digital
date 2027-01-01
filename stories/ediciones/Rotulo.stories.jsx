import React from 'react';
import { Rotulo } from '../../src/index.js';

/** Edición rótulo de taquería, en caricatura: un pulpo taquero atiende el puesto con ocho brazos, el gancho va en el letrero y las charlas son el menú del día, a $0. */
export default {
  title: "Ediciones/Rotulo",
  id: "ediciones-rotulo",
  component: Rotulo,
  parameters: { layout: 'centered', docs: { description: { component: "Edición rótulo de taquería, en caricatura: un pulpo taquero atiende el puesto con ocho brazos, el gancho va en el letrero y las charlas son el menú del día, a $0.\n\n- Recibe `evento`. Cada speaker es un platillo: el tema en grande, y abajo el formato y su nombre. Los `extras` salen como cortesía.\n- `menu` reemplaza los platillos por una lista libre de hasta 5 renglones.\n- Sin speakers, el platillo es el `titulo` del evento.\n- Va bien en eventos con comida.\n- El arte sale de `scripts/personajes/`; se regenera con `npm run personajes -- pulpo` y `python3 scripts/personajes/rotulo.py`." } } },
  args: {"escala": 0.75, "logo": "assets/logos/ug-jalisco.png"},
  argTypes: {"evento": {"control": "object", "description": "Datos del meetup. Lo que no pongas sale de EVENTO (el ejemplo)."}, "escala": {"control": {"type": "range", "min": 0.3, "max": 2, "step": 0.05}, "description": "1 = 540×675, que se exporta a 1080×1350"}, "logo": {"control": "text", "description": "URL del logo del UG"}, "barra": {"control": "boolean", "description": "Barra de cuatro tintas abajo"}, "menu": {"control": "object", "description": "Hasta 5 renglones; si no lo pones, sale de los speakers"}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const MenuDelDia = { name: "Menú del día" };
export const MenuATuGusto = { name: "Menú a tu gusto", args: {"menu": ["Retas de arquitectura", "Café de olla", "Kahoot con premios", "Networking con salsa"], "evento": {"nombre": "Noche de retas", "gancho": "¡Hay lugar!", "speakers": []}} };
