import React from 'react';
import { Highlight } from '../../src/index.js';

/** Brochazo de marcatextos con bordes rotos, girado -2°, para la palabra clave de un subtítulo (Strands SDK, Bedrock AgentCore). */
export default {
  title: "Piezas/Highlight",
  id: "piezas-highlight",
  component: Highlight,
  parameters: { layout: 'centered', docs: { description: { component: "Brochazo de marcatextos con bordes rotos, girado -2°, para la palabra clave de un subtítulo (Strands SDK, Bedrock AgentCore).\n\n- `tono`: `naranja` (por defecto), `rosa` para la zona rosa de la pieza, o `cantera` cuando ya hay otras zonas de color.\n- `rotate` cambia el giro; quédate entre -3° y 3°.\n- Uno por línea como máximo; el resto del texto va en `ink`." } } },
  args: {"children": "Strands SDK", "tono": "naranja", "rotate": -2},
  argTypes: {"children": {"control": "text"}, "tono": {"control": "inline-radio", "options": ["naranja", "rosa", "cantera"]}, "rotate": {"control": {"type": "range", "min": -6, "max": 6, "step": 0.5}}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const EnUnSubtitulo = { name: "En un subtítulo", render: (args) => <span style={{ fontSize: 34, fontWeight: 800 }}>Agentes de IA con <Highlight {...args} /></span> };
export const Rosa = { name: "Rosa", args: {"children": "jueves", "tono": "rosa", "rotate": 1.5}, render: (args) => <span style={{ fontSize: 34, fontWeight: 800 }}>Nos vemos el <Highlight {...args} /></span> };
