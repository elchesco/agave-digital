import React from 'react';
import { Hexacinetico, TituloCinetico } from '../../src/index.js';

/** Los hexágonos concéntricos del logo del UG en las cuatro tintas, como el op-art cinético mexicano: la firma de la base. */
export default {
  title: "Base/Hexacinetico",
  id: "base-hexacinetico",
  component: Hexacinetico,
  parameters: { layout: 'centered', docs: { description: { component: "Los hexágonos concéntricos del logo del UG en las cuatro tintas, como el op-art cinético mexicano: la firma de la base.\n\n- Llena un área (`width`, `height`) con anillos a `paso` px de grosor `grosor`, centrados en `cx`, `cy`. Pon el centro fuera del área para un patrón de esquina.\n- `hueco` es el hexágono vacío del centro, donde va `children` (la fecha en `TituloCinetico`).\n- `tonos` cambia el orden de las tintas o las limita a dos.\n- Úsalo como fondo de portada, de cierre de reel o de slide de sección; no detrás de texto largo." } } },
  args: {"width": 480, "height": 420, "paso": 14, "grosor": 5, "hueco": 70},
  argTypes: {"width": {"control": {"type": "range", "min": 120, "max": 1080, "step": 10}}, "height": {"control": {"type": "range", "min": 120, "max": 1350, "step": 10}}, "paso": {"control": {"type": "range", "min": 6, "max": 40, "step": 1}}, "grosor": {"control": {"type": "range", "min": 1, "max": 16, "step": 1}}, "hueco": {"control": {"type": "range", "min": 0, "max": 300, "step": 1}}, "cx": {"control": {"type": "range", "min": 0, "max": 1080, "step": 10}}, "cy": {"control": {"type": "range", "min": 0, "max": 1350, "step": 10}}, "tonos": {"control": "check", "options": ["naranja", "rosa", "jacaranda", "agave"]}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const ConFecha = { name: "Con fecha", render: (args) => <Hexacinetico {...args}><TituloCinetico size={64} style={{ color: 'var(--naranja)' }}>5</TituloCinetico></Hexacinetico> };
export const Esquina = { name: "Esquina", args: {"cx": 0, "cy": 420, "paso": 10, "grosor": 4, "tonos": ["rosa", "agave"]} };
