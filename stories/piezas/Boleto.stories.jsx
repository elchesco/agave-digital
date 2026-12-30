import React from 'react';
import { Boleto } from '../../src/index.js';

/** Boleto de evento troquelado: cuerpo `noche-raised` con los datos, talón naranja perforado con el día y el mes, y una tira de talavera en pixeles al pie. */
export default {
  title: "Piezas/Boleto",
  id: "piezas-boleto",
  component: Boleto,
  parameters: { layout: 'padded', docs: { description: { component: "Boleto de evento troquelado: cuerpo `noche-raised` con los datos, talón naranja perforado con el día y el mes, y una tira de talavera en pixeles al pie.\n\n- Para anuncios y recordatorios: lleva `evento`, `titulo`, `fecha`, `hora`, `lugar`, `dia` y `mes`. `nota` cambia el texto del talón (por defecto \"Admite uno\").\n- El talón es la única zona naranja de la pieza; no pongas un botón naranja junto a él.\n- Los datos van en mono (Share Tech Mono) y en mayúsculas, como un boleto impreso por máquina.\n- El título cabe en dos líneas; si no, recórtalo." } } },
  args: {"evento": "Meetup de Halloween", "titulo": "Agentes de IA con Strands SDK", "fecha": "Jueves", "hora": "7:00 PM", "lugar": "SoftServe · Piso 21", "dia": "05", "mes": "NOV"},
  argTypes: {"evento": {"control": "text"}, "titulo": {"control": "text"}, "fecha": {"control": "text"}, "hora": {"control": "text"}, "lugar": {"control": "text"}, "dia": {"control": "text"}, "mes": {"control": "text"}, "nota": {"control": "text"}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
  decorators: [(Story) => <div style={{ maxWidth: 680 }}><Story /></div>],
};

export const BoletoEjemplo = { name: "Boleto" };
