import React from 'react';
import { Pinata3D } from '../../src/3d/index.js';
import { escenaArgTypes, LOGO, ancho } from './_comun.jsx';

export default {
  title: '3D/Posada/Pinata3D',
  id: '3d-posada-pinata3d',
  component: Pinata3D,
  parameters: { layout: 'centered', docs: { description: { component: 'Piñata de siete picos con flecos, borlas y la insignia del UG al frente y atrás. Se balancea sola; con **¡Dale!** se sacude, revienta en dulces, confeti y estrellitas, y a los cuatro segundos se vuelve a armar.\n\n- `romperEn` la rompe sola en ese segundo y repite en bucle: es lo que se usa para grabar video.\n- Es de la edición Posada (diciembre), no de la base.' } } },
  args: { logo: LOGO, picos: 7, balanceo: 1, descargable: true },
  argTypes: {
    logo: { control: 'text', description: 'URL del logo para la insignia' },
    picos: { control: { type: 'range', min: 5, max: 11, step: 1 }, description: 'La tradicional lleva siete' },
    balanceo: { control: { type: 'range', min: 0, max: 2.5, step: 0.1 }, description: '0 quieta, 1 normal, 2 con viento' },
    colores: { control: 'object', description: 'Lista de colores del papel' },
    romperEn: { control: { type: 'number', min: 0.5, step: 0.5 }, description: 'Se rompe sola en este segundo (en bucle)' },
    ...escenaArgTypes,
  },
  decorators: [ancho(440)],
};

export const Colgada = { name: 'Colgada' };
export const Reventando = { name: 'Reventando (cuadro fijo)', args: { romperEn: 2, tiempo: 2.5 } };
