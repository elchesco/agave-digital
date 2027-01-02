import React, { useEffect, useLayoutEffect, useState } from 'react';
import { DocsContainer } from '@storybook/addon-docs/blocks';
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import noche, { dia } from './theme';

export const TEMAS = { Noche: 'dark', 'Día': 'light' };

const temaActual = (canal) => (canal.last(GLOBALS_UPDATED) ?? canal.last(SET_GLOBALS))?.[0]?.globals?.theme;

// El decorador de temas sólo corre donde hay historias; aquí se aplica también a las páginas que son puro texto.
export function Contenedor({ context, children }) {
  const { channel } = context;
  const [tema, setTema] = useState(() => temaActual(channel));
  useEffect(() => {
    const alCambiar = ({ globals }) => setTema(globals.theme);
    channel.on(GLOBALS_UPDATED, alCambiar);
    return () => channel.off(GLOBALS_UPDATED, alCambiar);
  }, [channel]);
  const id = TEMAS[tema] ?? TEMAS.Noche;
  useLayoutEffect(() => document.documentElement.setAttribute('data-theme', id), [id]);
  return <DocsContainer context={context} theme={id === 'light' ? dia : noche}>{children}</DocsContainer>;
}
