import React from 'react';
import { VentanaMessenger } from '../../src/index.js';

/** Edición Messenger, en caricatura: la conversación con el UG en una ventana de chat de los 2000s que tiembla por el zumbido, sobre un escritorio con campo de agaves. El robot DJ es la foto del UG, el pulpo taquero es la tuya, y abajo cada speaker "acaba de iniciar sesión". */
export default {
  title: "Ediciones/VentanaMessenger",
  id: "ediciones-ventanamessenger",
  component: VentanaMessenger,
  parameters: { layout: 'centered', docs: { description: { component: "Edición Messenger, en caricatura: la conversación con el UG en una ventana de chat de los 2000s que tiembla por el zumbido, sobre un escritorio con campo de agaves. El robot DJ es la foto del UG, el pulpo taquero es la tuya, y abajo cada speaker \"acaba de iniciar sesión\".\n\n- Por defecto arma los mensajes desde `evento` (gancho, extras, título y CTA). `pregunta` cambia lo que \"tú dices\".\n- `mensajes` reemplaza toda la conversación: `{de, txt}`, `{zumbido: true}` o `{de, grande, txt}`, donde `grande` sale en letra enorme. La letra se achica sola para que quepa; con más de 6 mensajes ya cuesta leerla.\n- Ideal para recordatorios.\n- El fondo sale de `python3 scripts/personajes/pantallas.py`." } } },
  args: {"escala": 0.75, "logo": "assets/logos/ug-jalisco.png", "pregunta": "¿y hay pizza o q?"},
  argTypes: {"evento": {"control": "object", "description": "Datos del meetup. Lo que no pongas sale de EVENTO (el ejemplo)."}, "escala": {"control": {"type": "range", "min": 0.3, "max": 2, "step": 0.05}, "description": "1 = 540×675, que se exporta a 1080×1350"}, "logo": {"control": "text", "description": "URL del logo del UG"}, "barra": {"control": "boolean", "description": "Barra de cuatro tintas abajo"}, "pregunta": {"control": "text", "description": "Lo que \"tú dices\""}, "mensajes": {"control": "object", "description": "Reemplaza la conversación"}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const Conversacion = { name: "Conversación" };
