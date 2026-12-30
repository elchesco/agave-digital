import React from 'react';
import { FirmaUG } from '../../src/index.js';

/** La barra de cuatro tintas con el logo y "AWS USER GROUP JALISCO": la parte de la base que va en todas las piezas. */
export default {
  title: "Base/FirmaUG",
  id: "base-firmaug",
  component: FirmaUG,
  parameters: { layout: 'padded', docs: { description: { component: "La barra de cuatro tintas con el logo y \"AWS USER GROUP JALISCO\": la parte de la base que va en todas las piezas.\n\n- `logo` es la URL del logo (el asset `ug-jalisco.png`); sin él dibuja un hexágono con \"UG\".\n- `extra` agrega a la derecha el nombre del evento o la fecha.\n- Va abajo de la pieza. Los carteles de edición ya traen la barra sola." } } },
  args: {"logo": "assets/logos/ug-jalisco.png", "extra": "Meetup de Halloween"},
  argTypes: {"logo": {"control": "text"}, "extra": {"control": "text", "description": "Nombre del evento o fecha"}, "className": {"table": {"disable": true}}, "style": {"table": {"disable": true}}},
  decorators: [(Story) => <div style={{ width: 900 }}><Story /></div>],
};

export const Firma = { name: "Firma" };
