import React from 'react';
// argTypes compartidos por todas las escenas 3D.
export const escenaArgTypes = {
  aspecto: { control: 'inline-radio', options: ['16/9', '1/1', '4/5', '9/16', '3/1'], description: 'Proporción del lienzo (y de la descarga)', table: { category: 'Escena' } },
  fondo: { control: 'inline-radio', options: ['noche', 'estrellas'], description: "'noche', 'estrellas' o cualquier color", table: { category: 'Escena' } },
  bloom: { control: { type: 'range', min: 0, max: 2, step: 0.05 }, description: 'Resplandor de lo que brilla. Sin valor usa el de la pieza.', table: { category: 'Escena' } },
  velocidad: { control: { type: 'range', min: 0, max: 3, step: 0.1 }, description: 'Multiplica el tiempo', table: { category: 'Escena' } },
  pausado: { control: 'boolean', table: { category: 'Escena' } },
  tiempo: { control: { type: 'number', min: 0, step: 0.1 }, description: 'Fija un instante (segundos) y no anima: para carteles', table: { category: 'Escena' } },
  camaraLibre: { control: 'boolean', description: 'Arrastra para girar la cámara', table: { category: 'Escena' } },
  descargable: { control: 'boolean', description: 'Muestra los botones PNG y Video', table: { category: 'Escena' } },
  nombre: { control: 'text', description: 'Nombre del archivo descargado', table: { category: 'Escena' } },
  etiqueta: { control: 'text', description: 'Texto alternativo para lectores de pantalla', table: { category: 'Escena' } },
  className: { table: { disable: true } },
  style: { table: { disable: true } },
};
export const LOGO = 'assets/logos/ug-jalisco.png';
/** Ancho del contenedor de la escena; una historia lo cambia con parameters.anchoEscena. */
export const ancho = (px) => (Story, ctx) => <div style={{ width: ctx.parameters.anchoEscena || px, maxWidth: '100%' }}><Story /></div>;
