import React from 'react';
import { CartelLucha } from '../../src/index.js';

/** Edición lucha libre en caricatura retrofuturista: uno o dos speakers enmascarados contra un robot bicho gigante, en una arena de la Guadalajara del futuro. */
export default {
  title: "Ediciones/CartelLucha",
  id: "ediciones-cartellucha",
  component: CartelLucha,
  parameters: { layout: 'centered', docs: { description: { component: "Edición lucha libre en caricatura retrofuturista: uno o dos speakers enmascarados contra un robot bicho gigante, en una arena de la Guadalajara del futuro.\n\n- Recibe `evento`; usa los dos primeros `speakers` (nombre, `alias` de luchador y tema). Con un solo speaker, queda mano a mano contra el robot.\n- Cada speaker puede traer su máscara: `mascara: { tono, motivo }`, con las mismas opciones del componente `Mascara`. Repítela cuando la persona vuelva.\n- `rival` (por defecto LOS BUGS), `lema` (A 2 DE 3 CAÍDAS SIN LÍMITE DE DEPLOYS) y `funcion` (FUNCIÓN ESTELAR) son los chistes de cada edición; cámbialos por el tema del meetup (EL LEGACY, LA FACTURA DE AWS, LOS PERMISOS DE IAM).\n- Los textos se achican solos para caber en su renglón. Un nombre de más de 24 letras ya se lee chico en el celular: usa nombre y un apellido.\n- El alias de cada speaker se acuerda con esa persona antes de publicar.\n- Para publicarlo: `npm run exportar -- CartelLucha cartel.png datos.json` saca el PNG de 1080×1350." } } },
  args: {"escala": 0.75, "logo": "assets/logos/ug-jalisco.png", "rival": "LOS BUGS", "lema": "A 2 DE 3 CAÍDAS SIN LÍMITE DE DEPLOYS", "funcion": "FUNCIÓN ESTELAR"},
  argTypes: {"evento": {"control": "object", "description": "Datos del meetup. Lo que no pongas sale de EVENTO (el ejemplo)."}, "escala": {"control": {"type": "range", "min": 0.3, "max": 2, "step": 0.05}, "description": "1 = 540×675, que se exporta a 1080×1350"}, "logo": {"control": "text", "description": "URL del logo del UG"}, "barra": {"control": "boolean", "description": "Barra de cuatro tintas abajo"}, "rival": {"control": "text"}, "lema": {"control": "text"}, "funcion": {"control": "text"}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const FuncionEstelar = { name: "Función estelar" };
export const ContraElLegacy = { name: "Contra el legacy", args: {"rival": "EL LEGACY", "lema": "MANO A MANO POR LA MIGRACIÓN A LA NUBE", "funcion": "GRAN FUNCIÓN", "evento": {"speakers": [{"nombre": "Axel Espinosa", "alias": "El Agente", "tema": "Workshop · Strands SDK", "mascara": {"tono": "naranja", "motivo": "hexagono"}}, {"nombre": "Guillermo Galván", "alias": "El Arquitecto", "tema": "Charla · Bedrock AgentCore", "mascara": {"tono": "agave", "motivo": "calavera"}}]}} };
export const ManoAMano = { name: "Mano a mano", args: {"funcion": "MANO A MANO", "rival": "LA FACTURA DE AWS", "lema": "SIN LÍMITE DE TIEMPO, CON LÍMITE DE PRESUPUESTO", "evento": {"speakers": [{"nombre": "Nombre Apellido", "alias": "La Optimizadora", "tema": "Charla · Costos en la nube", "mascara": {"tono": "agave", "motivo": "circuito"}}]}} };
