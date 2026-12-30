import React from 'react';
import { Reproductor } from '../../src/index.js';

/** Edición reproductor MP3: un skin metálico con la hora en LCD, visualizador y la agenda del evento como playlist. */
export default {
  title: "Ediciones/Reproductor",
  id: "ediciones-reproductor",
  component: Reproductor,
  parameters: { layout: 'centered', docs: { description: { component: "Edición reproductor MP3: un skin metálico con la hora en LCD, visualizador y la agenda del evento como playlist.\n\n- Recibe `evento` y usa `agenda`. `actual` marca la canción que suena (por defecto la cuarta).\n- Úsalo para publicar la agenda o como pantalla durante el evento." } } },
  args: {"escala": 0.75, "actual": 3},
  argTypes: {"evento": {"control": "object", "description": "Datos del meetup. Lo que no pongas sale de EVENTO (el ejemplo)."}, "escala": {"control": {"type": "range", "min": 0.3, "max": 2, "step": 0.05}, "description": "1 = 540×675, que se exporta a 1080×1350"}, "logo": {"control": "text", "description": "URL del logo del UG"}, "barra": {"control": "boolean", "description": "Barra de cuatro tintas abajo"}, "actual": {"control": {"type": "range", "min": 0, "max": 4, "step": 1}, "description": "Canción que suena"}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const Agenda = { name: "Agenda" };
