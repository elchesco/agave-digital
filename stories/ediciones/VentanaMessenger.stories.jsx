import React from 'react';
import { VentanaMessenger } from '../../src/index.js';

/** Edición Messenger: la conversación con el UG en una ventana de chat de los 2000s, con zumbido, nick con ~* *~ y el aviso de "acaba de iniciar sesión". */
export default {
  title: "Ediciones/VentanaMessenger",
  id: "ediciones-ventanamessenger",
  component: VentanaMessenger,
  parameters: { layout: 'centered', docs: { description: { component: "Edición Messenger: la conversación con el UG en una ventana de chat de los 2000s, con zumbido, nick con ~* *~ y el aviso de \"acaba de iniciar sesión\".\n\n- Por defecto arma los mensajes desde `evento` (gancho, extras, título y CTA). `pregunta` cambia lo que \"tú dices\"; `mensajes` reemplaza toda la conversación (`{de, txt}` o `{zumbido: true}`).\n- Ideal para recordatorios." } } },
  args: {"escala": 0.75, "pregunta": "¿y hay pizza o q?"},
  argTypes: {"evento": {"control": "object", "description": "Datos del meetup. Lo que no pongas sale de EVENTO (el ejemplo)."}, "escala": {"control": {"type": "range", "min": 0.3, "max": 2, "step": 0.05}, "description": "1 = 540×675, que se exporta a 1080×1350"}, "logo": {"control": "text", "description": "URL del logo del UG"}, "barra": {"control": "boolean", "description": "Barra de cuatro tintas abajo"}, "pregunta": {"control": "text", "description": "Lo que \"tú dices\""}, "mensajes": {"control": "object", "description": "Reemplaza la conversación"}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const Conversacion = { name: "Conversación" };
