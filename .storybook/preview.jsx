import { withThemeByDataAttribute } from '@storybook/addon-themes';
import { Contenedor, TEMAS } from './Contenedor.jsx';
import '../src/index.js';
import './preview.css';

/** @type { import('@storybook/react-vite').Preview } */
const preview = {
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    backgrounds: { disable: true },
    controls: { expanded: true, sort: 'requiredFirst' },
    docs: { container: Contenedor, toc: { headingSelector: 'h2, h3', title: 'En esta página' } },
    options: {
      storySort: {
        order: ['Bienvenida', 'Fundamentos', ['Colores', 'Tipografía', 'Espaciado y forma', 'Motivos'], 'Base', 'Ediciones', 'Muertos y lotería', 'Cyber', 'Piezas', '3D', ['Introducción', 'Base', 'Posada', 'Composiciones']],
      },
    },
  },
  decorators: [
    withThemeByDataAttribute({ themes: TEMAS, defaultTheme: 'Noche', attributeName: 'data-theme' }),
  ],
};
export default preview;
