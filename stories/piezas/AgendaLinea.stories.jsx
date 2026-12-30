import React from 'react';
import { AgendaLinea } from '../../src/index.js';

/** La agenda dibujada como una línea de Mi Macro o del Tren Ligero: cada actividad es una estación sobre una línea jacaranda. */
export default {
  title: "Piezas/AgendaLinea",
  id: "piezas-agendalinea",
  component: AgendaLinea,
  parameters: { layout: 'padded', docs: { description: { component: "La agenda dibujada como una línea de Mi Macro o del Tren Ligero: cada actividad es una estación sobre una línea jacaranda.\n\n- `paradas`: lista de `{hora, titulo, detalle, tipo}`. `tipo: \"break\"` dibuja un transbordo en `agave` (pizza, networking); `tipo: \"fin\"` dibuja la terminal cuadrada.\n- `actual` marca la estación en curso en naranja con \"Estás aquí\" y atenúa las anteriores. Úsalo en la pantalla del evento y en historias en vivo; quítalo en el anuncio.\n- `linea` es el texto del hexágono (por defecto UG)." } } },
  args: {"titulo": "Agenda del 5 de noviembre", "actual": 2, "paradas": [{"hora": "7:00", "titulo": "Bienvenida", "detalle": "Código de conducta y avisos"}, {"hora": "7:15", "titulo": "Charla: Bedrock AgentCore", "detalle": "Guillermo Galván · SoftServe"}, {"hora": "7:50", "titulo": "Break", "detalle": "Pizza, bebidas y fotos", "tipo": "break"}, {"hora": "8:10", "titulo": "Workshop: Strands SDK", "detalle": "Axel Espinosa · AWS"}, {"hora": "9:15", "titulo": "Kahoot y concurso de disfraces", "tipo": "fin"}]},
  argTypes: {"paradas": {"control": "object", "description": "{hora, titulo, detalle, tipo: parada | break | fin}"}, "actual": {"control": {"type": "range", "min": 0, "max": 4, "step": 1}, "description": "Estación en curso"}, "titulo": {"control": "text"}, "kicker": {"control": "text"}, "linea": {"control": "text", "description": "Texto del hexágono"}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const EnVivo = { name: "En vivo" };
export const Anuncio = { name: "Anuncio", args: {"actual": null} };
