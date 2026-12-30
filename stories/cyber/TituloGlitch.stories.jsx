import React from 'react';
import { TituloGlitch } from '../../src/index.js';

/** Título con aberración cromática: copias rosa y agave desfasadas detrás del texto y una franja cortada y corrida, como una señal que falla. */
export default {
  title: "Cyber/TituloGlitch",
  id: "cyber-tituloglitch",
  component: TituloGlitch,
  parameters: { layout: 'centered', docs: { description: { component: "Título con aberración cromática: copias rosa y agave desfasadas detrás del texto y una franja cortada y corrida, como una señal que falla.\n\n- Para la frase gancho de una pieza cyber: ¡ES MAÑANA!, ¡ES HOY!, NUEVO ORGANIZADOR. Una por pieza, en lugar del `display` normal.\n- `size` en px (por defecto 96). Acepta `\\n` para dos líneas.\n- Va sobre fondo `noche`: la franja usa ese color para tapar el texto de abajo." } } },
  args: {"children": "¡Es mañana!", "size": 104},
  argTypes: {"children": {"control": "text"}, "size": {"control": {"type": "range", "min": 32, "max": 200, "step": 1}}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
};

export const Glitch = { name: "Glitch" };
