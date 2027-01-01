import React from 'react';
import { Guirnalda3D } from '../../src/3d/index.js';
import { escenaArgTypes, ancho } from './_comun.jsx';

export default {
  title: '3D/Posada/Guirnalda3D',
  id: '3d-posada-guirnalda3d',
  component: Guirnalda3D,
  parameters: { layout: 'centered', docs: { description: { component: 'Serie de foquitos colgando de un cable verde. Los foquitos son luz de verdad en la escena: el bloom los hace brillar.\n\n- `patron`: `alternado` (dos prendidos, uno apagado, corriendo), `persecucion`, `aleatorio`, `respira` o `fijo`.' } } },
  args: { focos: 19, ancho: 1200, caida: 120, patron: 'alternado', velocidad: 1 },
  argTypes: {
    focos: { control: { type: 'range', min: 5, max: 40, step: 1 } },
    ancho: { control: { type: 'range', min: 400, max: 2000, step: 50 } },
    caida: { control: { type: 'range', min: 0, max: 300, step: 10 } },
    patron: { control: 'inline-radio', options: ['alternado', 'persecucion', 'aleatorio', 'respira', 'fijo'] },
    colores: { control: 'object' },
    ...escenaArgTypes,
    velocidad: { control: { type: 'range', min: 0, max: 3, step: 0.1 }, description: 'Velocidad del patrón' },
  },
  decorators: [ancho(820)],
};

export const Alternado = {};
export const Persecucion = { name: 'Persecución', args: { patron: 'persecucion', focos: 27 } };
