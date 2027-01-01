import React from 'react';
import { Texto3D } from '../../src/3d/index.js';
import { escenaArgTypes, ancho } from './_comun.jsx';

export default {
  title: '3D/Base/Texto3D',
  id: '3d-base-texto3d',
  component: Texto3D,
  parameters: { layout: 'centered', docs: { description: { component: 'Texto extruido con la fuente real (Monoton, Montserrat 800 o Lobster), letra por letra. Cada letra tiene cara de color y canto de otro.\n\n- `colores: \'tintas\'` reparte naranja, rosa, jacaranda y agave entre las letras.\n- `brillo` de 0.6 en adelante hace que la cara prenda con el bloom (como neón).\n- `animacion`: `pop` (entran y salen en cadena), `ola`, `giro` o `ninguna`.\n- "\\n" parte el texto en líneas.' } } },
  args: { texto: '5 NOV', fuente: 'monoton', tamano: 160, profundidad: 24, colores: 'tintas', canto: '#ffffff', brillo: 0.45, animacion: 'pop', ciclo: 5, descargable: true },
  argTypes: {
    texto: { control: 'text' },
    fuente: { control: 'inline-radio', options: ['monoton', 'montserrat', 'lobster'] },
    tamano: { control: { type: 'range', min: 40, max: 320, step: 5 } },
    profundidad: { control: { type: 'range', min: 2, max: 80, step: 1 } },
    colores: { control: 'object', description: "'tintas', un color o lista de colores" },
    canto: { control: 'color' },
    brillo: { control: { type: 'range', min: 0, max: 1.5, step: 0.05 } },
    animacion: { control: 'inline-radio', options: ['pop', 'ola', 'giro', 'ninguna'] },
    ciclo: { control: { type: 'range', min: 2, max: 12, step: 0.5 } },
    interlineado: { control: { type: 'range', min: 0.8, max: 1.6, step: 0.05 } },
    ...escenaArgTypes,
  },
  decorators: [ancho(720)],
};

export const Fecha = {};
export const Titulo = { name: 'Título en Montserrat', args: { texto: 'AWS User Group\nJalisco', fuente: 'montserrat', tamano: 110, colores: ['#ffffff'], canto: '#9e6bff', brillo: 0, animacion: 'ola', bloom: 0.15 } };
export const Posada = { name: 'Saludo en Lobster', args: { texto: '¡Feliz Navidad!', fuente: 'lobster', tamano: 150, profundidad: 26, colores: ['#fbe3c2'], canto: '#ff9900', brillo: 0.1, animacion: 'giro', fondo: 'estrellas' } };
