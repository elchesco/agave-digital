import React from 'react';
import { Minerva } from '../../src/index.js';

/** La Minerva en alambre de circuito: la diosa con casco, lanza de punta naranja y escudo hexagonal, sobre su pedestal, con la fuente de la glorieta en agave punteado. */
export default {
  title: "Cyber/Minerva",
  id: "cyber-minerva",
  component: Minerva,
  parameters: { layout: 'centered', docs: { description: { component: "La Minerva en alambre de circuito: la diosa con casco, lanza de punta naranja y escudo hexagonal, sobre su pedestal, con la fuente de la glorieta en agave punteado.\n\n- `hud` agrega esquinas de mira y las coordenadas de la glorieta en mono; `coords` cambia ese texto.\n- Brilla por defecto; `glow={false}` para ponerla dentro de otra cosa (cartas, paneles).\n- Es la firma de \"esto pasa en Guadalajara\": portadas de anuncio, cierre de reels, slide de sede." } } },
  args: {"hud": true, "glow": true, "size": 200},
  argTypes: {"hud": {"control": "boolean", "description": "Mira y coordenadas"}, "glow": {"control": "boolean"}, "size": {"control": {"type": "range", "min": 80, "max": 400, "step": 1}}, "coords": {"control": "text"}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const ConHUD = { name: "Con HUD" };
export const Sola = { name: "Sola", args: {"hud": false, "glow": false} };
