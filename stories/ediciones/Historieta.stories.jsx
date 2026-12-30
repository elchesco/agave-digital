import React from 'react';
import { Historieta } from '../../src/index.js';

/** Edición historieta: "Las aventuras del UG" en tres viñetas con puntos de trama, la Minerva, una calavera que pregunta y la onomatopeya con el gancho. Cierra con "Continuará..." y los datos. */
export default {
  title: "Ediciones/Historieta",
  id: "ediciones-historieta",
  component: Historieta,
  parameters: { layout: 'centered', docs: { description: { component: "Edición historieta: \"Las aventuras del UG\" en tres viñetas con puntos de trama, la Minerva, una calavera que pregunta y la onomatopeya con el gancho. Cierra con \"Continuará...\" y los datos.\n\n- Recibe `evento`. `serie` cambia el nombre de la historieta y `dialogo` lo que dice la calavera.\n- El número de la historieta es el día del evento." } } },
  args: {"escala": 0.75, "logo": "assets/logos/ug-jalisco.png", "serie": "LAS AVENTURAS DEL UG", "dialogo": "¿¡Y si mañana hacemos un agente de IA?!"},
  argTypes: {"evento": {"control": "object", "description": "Datos del meetup. Lo que no pongas sale de EVENTO (el ejemplo)."}, "escala": {"control": {"type": "range", "min": 0.3, "max": 2, "step": 0.05}, "description": "1 = 540×675, que se exporta a 1080×1350"}, "logo": {"control": "text", "description": "URL del logo del UG"}, "barra": {"control": "boolean", "description": "Barra de cuatro tintas abajo"}, "serie": {"control": "text"}, "dialogo": {"control": "text"}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const Capitulo = { name: "Capítulo" };
