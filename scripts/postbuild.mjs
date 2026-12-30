// Pone el nombre del sistema en el <title> del Storybook publicado.
import { readFileSync, writeFileSync } from 'node:fs';
const f = new URL('../storybook-static/index.html', import.meta.url);
writeFileSync(f, readFileSync(f, 'utf8').replace(/<title>[^<]*<\/title>/, '<title>Agave Digital · Storybook</title>'));
console.log('title listo');
