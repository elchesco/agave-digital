import React from 'react';
import { PapelPicado3D } from '../../src/3d/index.js';
import { escenaArgTypes, ancho } from './_comun.jsx';

export default {
  title: '3D/Posada/PapelPicado3D',
  id: '3d-posada-papelpicado3d',
  component: PapelPicado3D,
  parameters: { layout: 'centered', docs: { description: { component: 'Banderitas de papel recortado colgando de un hilo, ondeando con el viento. Son planos de papel que se doblan de verdad, no una imagen.\n\n- Sin `texto` llevan estrella y hexágono alternados.\n- Con `texto` cada bandera lleva una letra recortada en Montserrat 800 (ej. "AWS UG" o "2027").' } } },
  args: { banderas: 9, texto: '', figura: 'alternar', viento: 1 },
  argTypes: {
    banderas: { control: { type: 'range', min: 3, max: 16, step: 1 } },
    texto: { control: 'text', description: 'Una letra por bandera' },
    figura: { control: 'inline-radio', options: ['alternar', 'estrella', 'hexagono'] },
    viento: { control: { type: 'range', min: 0, max: 2.5, step: 0.1 } },
    colores: { control: 'object' },
    ...escenaArgTypes,
  },
  decorators: [ancho(820)],
};

export const Figuras = {};
export const ConLetras = { name: 'Con letras', args: { texto: 'AWS UG 2027' } };
