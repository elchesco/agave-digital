import React from 'react';
import { SpeakerCard } from '../../src/index.js';

/** Foto recortada en el hexágono del UG con aro naranja y sombra jacaranda desfasada, nombre en `naranja-text` y rol en `ink-muted`. */
export default {
  title: "Piezas/SpeakerCard",
  id: "piezas-speakercard",
  component: SpeakerCard,
  parameters: { layout: 'centered', docs: { description: { component: "Foto recortada en el hexágono del UG con aro naranja y sombra jacaranda desfasada, nombre en `naranja-text` y rol en `ink-muted`.\n\n- `talk` agrega arriba el tipo de participación (WORKSHOP, CHARLA, ORGANIZADOR) saliendo de una traza de circuito.\n- `size` es el ancho del hexágono: 96 en slides y posts, 72 en listas, 130 en el slide de equipo.\n- El consumidor pone la foto recortada en cuadrado con la cara centrada; el hexágono recorta las esquinas." } } },
  args: {"photo": "assets/fotos/fondo-gdl-agave.jpg", "name": "Nombre del speaker", "role": "Empresa · Rol", "talk": "Workshop", "size": 96},
  argTypes: {"photo": {"control": "text"}, "name": {"control": "text"}, "role": {"control": "text"}, "talk": {"control": "text", "description": "WORKSHOP, CHARLA, ORGANIZADOR"}, "size": {"control": {"type": "range", "min": 56, "max": 180, "step": 1}}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const Speaker = { name: "Speaker" };
export const Compacta = { name: "Compacta", args: {"name": "Otra persona", "role": "Organizador", "talk": "", "size": 72, "photo": "assets/motivos/talavera-pixel.svg"} };
