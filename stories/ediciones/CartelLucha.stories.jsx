import React from 'react';
import { CartelLucha } from '../../src/index.js';

/** Edición lucha libre: cartel de arena con los dos primeros speakers como luchadores enmascarados en "función estelar" contra un rival. */
export default {
  title: "Ediciones/CartelLucha",
  id: "ediciones-cartellucha",
  component: CartelLucha,
  parameters: { layout: 'centered', docs: { description: { component: "Edición lucha libre: cartel de arena con los dos primeros speakers como luchadores enmascarados en \"función estelar\" contra un rival.\n\n- Recibe `evento`; usa los dos primeros `speakers` (nombre, `alias` de luchador y tema).\n- `rival` (por defecto LOS BUGS), `lema` (A 2 DE 3 CAÍDAS SIN LÍMITE DE DEPLOYS) y `funcion` (FUNCIÓN ESTELAR) son los chistes de cada edición; cámbialos por el tema del meetup (EL LEGACY, LA FACTURA DE AWS, LOS PERMISOS DE IAM).\n- El alias de cada speaker se acuerda con él antes de publicar." } } },
  args: {"escala": 0.75, "rival": "LOS BUGS", "lema": "A 2 DE 3 CAÍDAS SIN LÍMITE DE DEPLOYS", "funcion": "FUNCIÓN ESTELAR"},
  argTypes: {"evento": {"control": "object", "description": "Datos del meetup. Lo que no pongas sale de EVENTO (el ejemplo)."}, "escala": {"control": {"type": "range", "min": 0.3, "max": 2, "step": 0.05}, "description": "1 = 540×675, que se exporta a 1080×1350"}, "logo": {"control": "text", "description": "URL del logo del UG"}, "barra": {"control": "boolean", "description": "Barra de cuatro tintas abajo"}, "rival": {"control": "text"}, "lema": {"control": "text"}, "funcion": {"control": "text"}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const FuncionEstelar = { name: "Función estelar" };
export const ContraElLegacy = { name: "Contra el legacy", args: {"rival": "EL LEGACY", "lema": "MANO A MANO POR LA MIGRACIÓN A LA NUBE", "funcion": "GRAN FUNCIÓN"} };
