import React from 'react';
import { CartaLoteria } from '../../src/index.js';

/** Una carta de lotería mexicana: número en la esquina, imagen enmarcada y el nombre abajo en mayúsculas, sobre papel `cantera`. */
export default {
  title: "Muertos y lotería/CartaLoteria",
  id: "muertos-y-loteria-cartaloteria",
  component: CartaLoteria,
  parameters: { layout: 'centered', docs: { description: { component: "Una carta de lotería mexicana: número en la esquina, imagen enmarcada y el nombre abajo en mayúsculas, sobre papel `cantera`.\n\n- Para presentar speakers, organizadores o los temas del meetup: EL AGENTE, LA CALAVERA, LA MINERVA. El título lleva artículo (EL, LA) como en la lotería.\n- Sin `src`, `arte` dibuja `agave` (por defecto), `calavera`, `minerva` o `cempasuchil` sobre el `tono` (`jacaranda`, `naranja`, `rosa`, `agave` o `noche`). La Minerva luce mejor en `noche`; la flor, en `jacaranda` o `noche`.\n- Con `src` muestra la foto; `fit=\"contain\"` para logos.\n- En grupo, gira cada carta entre -4° y 4° y alterna tonos." } } },
  args: {"titulo": "El Agente", "numero": 1, "arte": "agave", "tono": "jacaranda", "width": 220, "rotate": 0},
  argTypes: {"titulo": {"control": "text", "description": "Con artículo: EL, LA"}, "numero": {"control": "text"}, "arte": {"control": "select", "options": ["agave", "calavera", "minerva", "cempasuchil"]}, "tono": {"control": "select", "options": ["jacaranda", "naranja", "rosa", "agave", "noche"]}, "width": {"control": {"type": "range", "min": 120, "max": 360, "step": 1}}, "rotate": {"control": {"type": "range", "min": -10, "max": 10, "step": 1}}, "src": {"control": "text", "description": "Foto (reemplaza el arte)"}, "fit": {"control": "inline-radio", "options": ["cover", "contain"]}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const ElAgente = { name: "El Agente" };
export const LaCalavera = { name: "La Calavera", args: {"titulo": "La Calavera", "numero": 2, "arte": "calavera", "tono": "rosa"} };
export const LaMinerva = { name: "La Minerva", args: {"titulo": "La Minerva", "numero": 3, "arte": "minerva", "tono": "noche"} };
export const ConFoto = { name: "Con foto", args: {"titulo": "El Workshop", "numero": 12, "src": "assets/fotos/fondo-gdl-agave.jpg"} };
