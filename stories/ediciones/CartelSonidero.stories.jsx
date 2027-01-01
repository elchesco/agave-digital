import React from 'react';
import { CartelSonidero } from '../../src/index.js';

/** Edición sonidero en caricatura retrofuturista: un robot DJ con penacho de agave en su consola, entre torres de bocinas y con la plaza llena. */
export default {
  title: "Ediciones/CartelSonidero",
  id: "ediciones-cartelsonidero",
  component: CartelSonidero,
  parameters: { layout: 'centered', docs: { description: { component: "Edición sonidero en caricatura retrofuturista: un robot DJ con penacho de agave en su consola, entre torres de bocinas y con la plaza llena.\n\n- Recibe `evento`. El título sale del nombre: \"Meetup de Halloween\" se vuelve GRAN MEETUP / DE HALLOWEEN. `titular` cambia el primer renglón.\n- El `gancho` va en la estrella (¡ES MAÑANA!, ¡ES HOY!): hasta tres palabras cortas.\n- Usa los dos primeros `speakers` con su tema. Sin speakers, anuncia el `titulo` y el `cta`.\n- Va bien para el día del evento, cuando hay mucho ruido en el feed.\n- Para publicarlo: `npm run exportar -- CartelSonidero cartel.png datos.json` saca el PNG de 1080×1350." } } },
  args: {"escala": 0.75, "logo": "assets/logos/ug-jalisco.png", "titular": "GRAN MEETUP"},
  argTypes: {"evento": {"control": "object", "description": "Datos del meetup. Lo que no pongas sale de EVENTO (el ejemplo)."}, "escala": {"control": {"type": "range", "min": 0.3, "max": 2, "step": 0.05}, "description": "1 = 540×675, que se exporta a 1080×1350"}, "logo": {"control": "text", "description": "URL del logo del UG"}, "barra": {"control": "boolean", "description": "Barra de cuatro tintas abajo"}, "titular": {"control": "text", "description": "El primer renglón del título"}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const GranMeetup = { name: "Gran meetup" };
export const Posada = { name: "Posada", args: {"titular": "GRAN BAILE", "evento": {"gancho": "¡Es hoy!", "dia": "12", "mes": "DIC", "nombre": "Posada del UG", "titulo": "Charla: serverless en producción", "fecha": "Sáb 12 dic", "hora": "6:00 PM", "lugar": "Por confirmar"}} };
