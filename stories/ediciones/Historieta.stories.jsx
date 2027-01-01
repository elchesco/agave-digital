import React from 'react';
import { Historieta } from '../../src/index.js';

/** Edición historieta, en caricatura: una página de cómic con tres viñetas. Cae un servidor y se vuelve monstruo de cables, la heroína agave responde y el golpe trae el gancho como onomatopeya. Abajo, cada charla es un capítulo. */
export default {
  title: "Ediciones/Historieta",
  id: "ediciones-historieta",
  component: Historieta,
  parameters: { layout: 'centered', docs: { description: { component: "Edición historieta, en caricatura: una página de cómic con tres viñetas. Cae un servidor y se vuelve monstruo de cables, la heroína agave responde y el golpe trae el gancho como onomatopeya. Abajo, cada charla es un capítulo.\n\n- Recibe `evento`; usa los dos primeros speakers. Con uno, el recuadro ocupa todo el ancho; sin speakers, lleva el `titulo` del evento.\n- `serie` cambia el nombre de la historieta y `dialogo` lo que dice la heroína (se lee mejor con menos de 60 letras).\n- El número de la historieta es el día del evento.\n- Va bien para anunciar un workshop como aventura en capítulos.\n- El arte sale de `scripts/personajes/`; se regenera con `npm run personajes -- heroina` (o `retrato`, `servidor`) y `python3 scripts/personajes/historieta.py`." } } },
  args: {"escala": 0.75, "logo": "assets/logos/ug-jalisco.png", "serie": "LAS AVENTURAS DEL UG", "dialogo": "¿¡Y si mañana hacemos un agente de IA?!"},
  argTypes: {"evento": {"control": "object", "description": "Datos del meetup. Lo que no pongas sale de EVENTO (el ejemplo)."}, "escala": {"control": {"type": "range", "min": 0.3, "max": 2, "step": 0.05}, "description": "1 = 540×675, que se exporta a 1080×1350"}, "logo": {"control": "text", "description": "URL del logo del UG"}, "barra": {"control": "boolean", "description": "Barra de cuatro tintas abajo"}, "serie": {"control": "text", "description": "El nombre de la historieta"}, "dialogo": {"control": "text", "description": "Lo que dice la heroína"}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const Capitulo = { name: "Capítulo" };
export const OtroNumero = { name: "Otro número", args: {"serie": "Crónicas de la nube", "dialogo": "¡Nadie tumba producción en viernes!", "evento": {"nombre": "Noche de resiliencia", "gancho": "¡Al rescate!", "dia": "12", "speakers": [{"nombre": "Axel Espinosa", "tema": "Workshop · Multi-AZ sin drama"}]}} };
