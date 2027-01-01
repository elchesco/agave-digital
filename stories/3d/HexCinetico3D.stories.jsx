import React from 'react';
import { HexCinetico3D } from '../../src/3d/index.js';
import { escenaArgTypes, LOGO, ancho } from './_comun.jsx';

export default {
  title: '3D/Base/HexCinetico3D',
  id: '3d-base-hexcinetico3d',
  component: HexCinetico3D,
  parameters: { layout: 'centered', docs: { description: { component: 'Los hexágonos concéntricos del logo, en naranja, rosa, jacaranda y agave, separados en profundidad. Es la firma cinética de la base llevada a 3D.\n\n- `movimiento`: `ola` (los anillos avanzan y regresan en cadena), `escalera` (pirámide fija), `respira` (se abre y se cierra) y `abanico` (giran desfasados).\n- Con `logo` la insignia del UG queda al centro.' } } },
  args: { anillos: 9, movimiento: 'ola', profundidad: 140, brillo: 0.35, descargable: true },
  argTypes: {
    anillos: { control: { type: 'range', min: 4, max: 14, step: 1 }, description: 'Cuántos anillos' },
    movimiento: { control: 'inline-radio', options: ['ola', 'escalera', 'respira', 'abanico'] },
    profundidad: { control: { type: 'range', min: 0, max: 400, step: 10 }, description: 'Separación en z entre anillos' },
    brillo: { control: { type: 'range', min: 0, max: 1.5, step: 0.05 }, description: 'Cuánta luz emiten los anillos' },
    colores: { control: 'object', description: "'tintas' o lista de colores" },
    logo: { control: 'text', description: 'Con logo, la insignia va al centro' },
    ...escenaArgTypes,
  },
  decorators: [ancho(480)],
};

export const Ola = {};
export const ConInsignia = { name: 'Con insignia', args: { logo: LOGO, movimiento: 'respira' } };
export const Escalera = { args: { movimiento: 'escalera', anillos: 11, brillo: 0.6 } };
