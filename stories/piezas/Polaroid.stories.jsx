import React from 'react';
import { Polaroid } from '../../src/index.js';

/** Foto en polaroid color `cantera` con cinta naranja y pie en `marker`, para recaps e historias. */
export default {
  title: "Piezas/Polaroid",
  id: "piezas-polaroid",
  component: Polaroid,
  parameters: { layout: 'centered', docs: { description: { component: "Foto en polaroid color `cantera` con cinta naranja y pie en `marker`, para recaps e historias.\n\n- `fecha` estampa la fecha en naranja brillante en la esquina de la foto, como las cámaras de rollo (\"05 11 26\").\n- Gira cada polaroid entre -7° y 7° y apílalas; el pie dice qué pasó en la foto en dos a cuatro palabras." } } },
  args: {"src": "assets/fotos/fondo-gdl-agave.jpg", "caption": "Así se vivió", "fecha": "05 11 26", "rotate": -5, "width": 240, "tape": true},
  argTypes: {"src": {"control": "text"}, "caption": {"control": "text"}, "fecha": {"control": "text", "description": "Fecha de cámara de rollo"}, "rotate": {"control": {"type": "range", "min": -10, "max": 10, "step": 1}}, "width": {"control": {"type": "range", "min": 120, "max": 400, "step": 1}}, "tape": {"control": "boolean"}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const Recap = { name: "Recap" };
export const Talavera = { name: "Talavera", args: {"src": "assets/motivos/talavera-pixel.svg", "caption": "¡Manos al código!", "fecha": "", "rotate": 4} };
