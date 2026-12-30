import React from 'react';
import { Visor } from '../../src/index.js';

/** El visor de cámara de las historias: esquinas, REC parpadeando en `rec`, código de tiempo, batería de pixeles y la retícula de tercios sobre una foto. */
export default {
  title: "Cyber/Visor",
  id: "cyber-visor",
  component: Visor,
  parameters: { layout: 'centered', docs: { description: { component: "El visor de cámara de las historias: esquinas, REC parpadeando en `rec`, código de tiempo, batería de pixeles y la retícula de tercios sobre una foto.\n\n- Los trazos van en `cantera` en ambos temas, porque siempre están sobre una foto; los textos en mono.\n- `tc` es el texto de arriba a la derecha (código de tiempo o datos de exposición); `fecha` va abajo a la derecha.\n- `ratio` por defecto es `4 / 5`; usa `9 / 16` para historias y `1 / 1` para el feed. `rec={false}` cuando no es video.\n- Es para abrir una historia o un reel (\"así se vivió\"), no para cada foto." } } },
  args: {"src": "assets/fotos/fondo-gdl-agave.jpg", "tc": "00:03:12", "fecha": "05.11.26", "rec": true, "ratio": "4 / 5", "width": 320},
  argTypes: {"src": {"control": "text"}, "tc": {"control": "text", "description": "Código de tiempo o exposición"}, "fecha": {"control": "text"}, "rec": {"control": "boolean"}, "ratio": {"control": "inline-radio", "options": ["4 / 5", "9 / 16", "1 / 1"]}, "width": {"control": {"type": "range", "min": 160, "max": 600, "step": 1}}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const Grabando = { name: "Grabando" };
export const Foto = { name: "Foto", args: {"rec": false, "tc": "F2.8 · 1/60", "fecha": "GDL", "ratio": "1 / 1"} };
