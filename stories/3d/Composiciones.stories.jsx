import React from 'react';
import { FechaTunel3D, Posada3D } from '../../src/3d/index.js';
import { escenaArgTypes, LOGO, ancho } from './_comun.jsx';

/** Piezas armadas con `componer`: varias piezas 3D en una sola escena. */
export default {
  title: '3D/Composiciones',
  id: '3d-composiciones',
  parameters: { layout: 'centered', docs: { description: { component: 'Escenas completas armadas con `componer([...])`: cada elemento es una pieza con su posición y escala. Son buenas para bajar como PNG o video directo a redes.' } } },
  argTypes: escenaArgTypes,
};

export const FechaEnTunel = {
  name: 'Fecha en túnel',
  render: (args) => <FechaTunel3D {...args} />,
  args: { fecha: '5 NOV', fuente: 'monoton', descargable: true, aspecto: '1/1' },
  argTypes: { fecha: { control: 'text', description: '"\\n" parte líneas' }, fuente: { control: 'inline-radio', options: ['monoton', 'montserrat', 'lobster'] }, velocidadTunel: { control: { type: 'range', min: 50, max: 1500, step: 10 } } },
  decorators: [ancho(560)],
};

export const Posada = {
  name: 'Posada completa',
  render: (args) => <Posada3D {...args} />,
  args: { saludo: '¡Feliz Posada!', texto: 'AWS UG', logo: LOGO, descargable: true, aspecto: '16/9' },
  argTypes: { saludo: { control: 'text' }, texto: { control: 'text', description: 'Letras del papel picado' }, logo: { control: 'text' } },
  decorators: [ancho(900)],
};
