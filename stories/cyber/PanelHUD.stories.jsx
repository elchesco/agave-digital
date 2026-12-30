import React from 'react';
import { PanelHUD } from '../../src/index.js';

/** Panel holográfico con dos esquinas cortadas, borde neón con brillo, scanlines y un encabezado en mono. */
export default {
  title: "Cyber/PanelHUD",
  id: "cyber-panelhud",
  component: PanelHUD,
  parameters: { layout: 'centered', docs: { description: { component: "Panel holográfico con dos esquinas cortadas, borde neón con brillo, scanlines y un encabezado en mono.\n\n- Para datos: sede, registro, horario, requisitos del workshop. `titulo` es la etiqueta corta y `meta` el dato de máquina a la derecha (7:00 PM, PISO 21).\n- `tono`: `agave` (por defecto), `rosa`, `jacaranda` o `naranja`. No pongas dos paneles del mismo tono juntos.\n- El contenido va en `children`, con Montserrat para lo que se lee y mono solo para datos." } } },
  args: {"titulo": "Sede", "meta": "Piso 21", "tono": "agave"},
  argTypes: {"titulo": {"control": "text"}, "meta": {"control": "text", "description": "Dato de máquina a la derecha"}, "tono": {"control": "select", "options": ["agave", "rosa", "jacaranda", "naranja"]}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const Sede = { name: "Sede", render: (args) => <PanelHUD {...args} style={{ width: 420 }}><div style={{ fontSize: 28, fontWeight: 800 }}>SoftServe</div><div style={{ color: 'var(--ink-muted)', fontSize: 16, marginTop: 6 }}>Av. Adolfo López Mateos Nte. 2405</div></PanelHUD> };
export const Registro = { name: "Registro", args: {"titulo": "Registro", "meta": "7:00 PM", "tono": "rosa"}, render: (args) => <PanelHUD {...args} style={{ width: 420 }}><div style={{ fontSize: 28, fontWeight: 800 }}>Últimos lugares</div><div style={{ color: 'var(--ink-muted)', fontSize: 16, marginTop: 6 }}>Regístrate en Meetup.com</div></PanelHUD> };
