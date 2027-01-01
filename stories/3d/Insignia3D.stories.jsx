import React from 'react';
import { Insignia3D } from '../../src/3d/index.js';
import { escenaArgTypes, LOGO, ancho } from './_comun.jsx';

export default {
  title: '3D/Base/Insignia3D',
  id: '3d-base-insignia3d',
  component: Insignia3D,
  parameters: { layout: 'centered', docs: { description: { component: 'El logo del UG en una placa hexagonal con canto metálico. Se lee derecho por los dos lados, así que puede girar como moneda.\n\n- Es la pieza 3D mínima de la base: va en aperturas de video, avatares animados y el cierre de los reels.\n- `canto` cambia el color del borde; el jacaranda es el de la marca.' } } },
  args: { logo: LOGO, giro: 'vaiven', canto: '#9e6bff', grosor: 36, descargable: true },
  argTypes: {
    logo: { control: 'text', description: 'URL del logo (ug-jalisco.png). Vacío dibuja uno de reserva.' },
    giro: { control: 'inline-radio', options: ['vaiven', 'moneda', 'quieta'], description: 'vaiven se mece, moneda gira completa, quieta se queda de tres cuartos' },
    canto: { control: 'color', description: 'Color del canto metálico' },
    grosor: { control: { type: 'range', min: 12, max: 80, step: 2 }, description: 'Grosor de la placa' },
    ...escenaArgTypes,
  },
  decorators: [ancho(420)],
};

export const Vaiven = { name: 'Vaivén' };
export const Moneda = { args: { giro: 'moneda' } };
export const CantoNaranja = { name: 'Canto naranja', args: { canto: '#ff9900', giro: 'quieta' } };
