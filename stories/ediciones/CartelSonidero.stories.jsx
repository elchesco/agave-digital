import React from 'react';
import { CartelSonidero } from '../../src/index.js';

/** Edición sonidero: cartel fluorescente de baile con rayos rosa y naranja, GRAN MEETUP en letra sombreada, la estrella con el gancho y "con la participación especial de" los speakers. */
export default {
  title: "Ediciones/CartelSonidero",
  id: "ediciones-cartelsonidero",
  component: CartelSonidero,
  parameters: { layout: 'centered', docs: { description: { component: "Edición sonidero: cartel fluorescente de baile con rayos rosa y naranja, GRAN MEETUP en letra sombreada, la estrella con el gancho y \"con la participación especial de\" los speakers.\n\n- Recibe `evento`. El segundo título sale del `nombre` sin la palabra \"Meetup\".\n- Es la edición más ruidosa: úsala para el día del evento o para un anuncio grande." } } },
  args: {"escala": 0.75},
  argTypes: {"evento": {"control": "object", "description": "Datos del meetup. Lo que no pongas sale de EVENTO (el ejemplo)."}, "escala": {"control": {"type": "range", "min": 0.3, "max": 2, "step": 0.05}, "description": "1 = 540×675, que se exporta a 1080×1350"}, "logo": {"control": "text", "description": "URL del logo del UG"}, "barra": {"control": "boolean", "description": "Barra de cuatro tintas abajo"}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const GranMeetup = { name: "Gran meetup" };
