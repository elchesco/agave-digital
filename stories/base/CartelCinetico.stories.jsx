import React from 'react';
import { CartelCinetico } from '../../src/index.js';

/** El cartel de la base: hexágonos concéntricos con el día y el mes al centro, el gancho en Monoton y los datos abajo con la firma. */
export default {
  title: "Base/CartelCinetico",
  id: "base-cartelcinetico",
  component: CartelCinetico,
  parameters: { layout: 'centered', docs: { description: { component: "El cartel de la base: hexágonos concéntricos con el día y el mes al centro, el gancho en Monoton y los datos abajo con la firma.\n\n- Recibe `evento` (ver `EVENTO`); solo cambia los datos. `logo` para la firma, `escala` para el tamaño (1 = 540×675, que se exporta a 1080×1350).\n- Es la opción por defecto cuando un meetup no tiene edición." } } },
  args: {"escala": 0.75, "logo": "assets/logos/ug-jalisco.png"},
  argTypes: {"evento": {"control": "object", "description": "Datos del meetup. Lo que no pongas sale de EVENTO (el ejemplo)."}, "escala": {"control": {"type": "range", "min": 0.3, "max": 2, "step": 0.05}, "description": "1 = 540×675, que se exporta a 1080×1350"}, "logo": {"control": "text", "description": "URL del logo del UG"}, "barra": {"control": "boolean", "description": "Barra de cuatro tintas abajo"}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const Halloween = { name: "Halloween" };
export const OtroEvento = { name: "Otro evento", args: {"evento": {"gancho": "¡Es hoy!", "dia": "12", "mes": "DIC", "nombre": "Posada del UG", "titulo": "Charla: serverless en producción", "fecha": "Sáb 12 dic", "hora": "6:00 PM", "lugar": "Por confirmar"}} };
