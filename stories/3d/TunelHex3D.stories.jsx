import React from 'react';
import { TunelHex3D } from '../../src/3d/index.js';
import { escenaArgTypes, ancho } from './_comun.jsx';

export default {
  title: '3D/Base/TunelHex3D',
  id: '3d-base-tunelhex3d',
  component: TunelHex3D,
  parameters: { layout: 'centered', docs: { description: { component: 'Anillos hexagonales luminosos en las cuatro tintas que vienen desde el fondo hacia la cámara. Sirve de fondo para fechas, cuentas regresivas y transiciones de video.\n\n- Con `velocidad` alta se vuelve hiperespacio; con `giro` se tuerce.\n- Para poner algo adentro usa `componer` (ver Composiciones → Fecha en túnel).' } } },
  args: { velocidad: 420, anillos: 18, grosor: 16, giro: 0.5, brillo: 0.9, descargable: true },
  argTypes: {
    velocidad: { control: { type: 'range', min: 50, max: 1500, step: 10 }, description: 'Unidades por segundo' },
    anillos: { control: { type: 'range', min: 6, max: 30, step: 1 } },
    grosor: { control: { type: 'range', min: 4, max: 60, step: 1 } },
    giro: { control: { type: 'range', min: 0, max: 3, step: 0.1 } },
    brillo: { control: { type: 'range', min: 0, max: 2.5, step: 0.05 } },
    colores: { control: 'object' },
    ...escenaArgTypes,
  },
  decorators: [ancho(720)],
};

export const Paseo = {};
export const Hiperespacio = { args: { velocidad: 1300, giro: 1.6, grosor: 10, anillos: 26 } };
