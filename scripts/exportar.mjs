// Exporta un cartel a PNG de 1080×1350, listo para publicar. Necesita Google Chrome y el Storybook corriendo.
// Correr: npm run storybook          (en otra terminal)
//         npm run exportar -- CartelLucha salida.png [datos.json]
// datos.json lleva las props del cartel, por ejemplo {"rival": "EL LEGACY", "evento": {"fecha": "Sáb 12 dic"}}.
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright-core';

const [componente, salida, datos] = process.argv.slice(2);
if (!componente || !salida) { console.error('Uso: npm run exportar -- <Componente> <salida.png> [datos.json]'); process.exit(1); }
const base = process.env.STORYBOOK_URL || 'http://localhost:6006';
const indice = await fetch(`${base}/index.json`).then((r) => r.json()).catch(() => { console.error(`No encontré el Storybook en ${base}. Córrelo con: npm run storybook`); process.exit(1); });
const historia = Object.values(indice.entries).find((x) => x.type === 'story' && x.title.split('/').pop() === componente);
if (!historia) { console.error(`No existe el cartel ${componente}`); process.exit(1); }

const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1200, height: 1450 } });
await p.goto(`${base}/iframe.html?viewMode=story&id=${historia.id}`, { waitUntil: 'networkidle' });
const args = { ...(datos ? JSON.parse(readFileSync(datos, 'utf8')) : {}), escala: 2 };
await p.evaluate(({ id, args }) => window.__STORYBOOK_ADDONS_CHANNEL__.emit('updateStoryArgs', { storyId: id, updatedArgs: args }), { id: historia.id, args });
const cartel = p.locator('.ag-lz');
await p.waitForFunction(() => document.querySelector('.ag-lz')?.offsetWidth === 1080);
await p.waitForLoadState('networkidle');
await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode())); });
await p.waitForTimeout(300);
await cartel.screenshot({ path: salida });
await b.close();
console.log(`${salida} listo (1080×1350)`);
