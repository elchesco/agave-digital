import React from 'react';
import { CartelVapor } from '../../src/index.js';

/** Edición vaporwave, en caricatura: la Minerva como androide sobre una glorieta flotante, con lanza de neón, escudo de hexágonos, su lechuza y un vochito volador. Atrás, el sol rayado y Guadalajara; abajo, cada charla en su ventanita .exe. */
export default {
  title: "Ediciones/CartelVapor",
  id: "ediciones-cartelvapor",
  component: CartelVapor,
  parameters: { layout: 'centered', docs: { description: { component: "Edición vaporwave, en caricatura: la Minerva como androide sobre una glorieta flotante, con lanza de neón, escudo de hexágonos, su lechuza y un vochito volador. Atrás, el sol rayado y Guadalajara; abajo, cada charla en su ventanita .exe.\n\n- Recibe `evento`; usa los dos primeros speakers para las ventanas. Con uno, la ventana ocupa todo el ancho; sin speakers, lleva el `titulo` del evento.\n- Va bien con charlas de nube y arquitectura.\n- El arte sale de `scripts/personajes/`; se regenera con `npm run personajes -- minerva` y `python3 scripts/personajes/vapor.py`." } } },
  args: {"escala": 0.75, "logo": "assets/logos/ug-jalisco.png"},
  argTypes: {"evento": {"control": "object", "description": "Datos del meetup. Lo que no pongas sale de EVENTO (el ejemplo)."}, "escala": {"control": {"type": "range", "min": 0.3, "max": 2, "step": 0.05}, "description": "1 = 540×675, que se exporta a 1080×1350"}, "logo": {"control": "text", "description": "URL del logo del UG"}, "barra": {"control": "boolean", "description": "Barra de cuatro tintas abajo"}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const MinervaVaporwave = { name: "Minerva vaporwave" };
export const UnaSolaCharla = { name: "Una sola charla", args: {"evento": {"nombre": "Noche de arquitectura", "gancho": "Sube a la nube", "speakers": [{"nombre": "Axel Espinosa", "tema": "Charla · Aurora DSQL"}]}} };
