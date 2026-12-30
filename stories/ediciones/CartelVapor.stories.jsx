import React from 'react';
import { CartelVapor } from '../../src/index.js';

/** Edición vaporwave: la Minerva como estatua frente a un sol rayado, agaves en lugar de palmeras, piso de neón y los speakers en ventanitas .exe. */
export default {
  title: "Ediciones/CartelVapor",
  id: "ediciones-cartelvapor",
  component: CartelVapor,
  parameters: { layout: 'centered', docs: { description: { component: "Edición vaporwave: la Minerva como estatua frente a un sol rayado, agaves en lugar de palmeras, piso de neón y los speakers en ventanitas .exe.\n\n- Recibe `evento`; usa los dos primeros speakers para las ventanas.\n- Va bien con charlas de nube y arquitectura." } } },
  args: {"escala": 0.75},
  argTypes: {"evento": {"control": "object", "description": "Datos del meetup. Lo que no pongas sale de EVENTO (el ejemplo)."}, "escala": {"control": {"type": "range", "min": 0.3, "max": 2, "step": 0.05}, "description": "1 = 540×675, que se exporta a 1080×1350"}, "logo": {"control": "text", "description": "URL del logo del UG"}, "barra": {"control": "boolean", "description": "Barra de cuatro tintas abajo"}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const MinervaVaporwave = { name: "Minerva vaporwave" };
