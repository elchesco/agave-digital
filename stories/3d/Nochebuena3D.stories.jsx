import React from 'react';
import { Nochebuena3D } from '../../src/3d/index.js';
import { escenaArgTypes, ancho } from './_comun.jsx';

export default {
  title: '3D/Posada/Nochebuena3D',
  id: '3d-posada-nochebuena3d',
  component: Nochebuena3D,
  parameters: { layout: 'centered', docs: { description: { component: 'La nochebuena (flor de Pascua), planta mexicana y flor de diciembre: hojas verdes, brácteas rojas, corona rosa y ciatios amarillos, cada pétalo curvo en 3D.\n\n- `cantidad` de 1 a 5 arma un ramo.\n- `bracteas` y `centro` cambian los colores; en rosa y amarillo queda más de la marca.' } } },
  args: { cantidad: 1, bracteas: '#e8173f', centro: '#ff2e93', hojas: '#1f7a4f', giro: 0.12 },
  argTypes: {
    cantidad: { control: { type: 'range', min: 1, max: 5, step: 1 } },
    bracteas: { control: 'color' },
    centro: { control: 'color' },
    hojas: { control: 'color' },
    giro: { control: { type: 'range', min: 0, max: 1, step: 0.02 } },
    ...escenaArgTypes,
  },
  decorators: [ancho(420)],
};

export const Nochebuena = {};
export const Ramo = { args: { cantidad: 5, bracteas: '#ff2e93', centro: '#ffe600', aspecto: '16/9' }, parameters: { anchoEscena: 760 } };
