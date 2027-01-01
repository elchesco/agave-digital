// Revisa las ediciones en caricatura con datos normales y extremos: nada de texto fuera del cartel, tapado o ilegible.
// Correr: npm run storybook (en otra terminal) y luego npm run revisar
import { chromium } from 'playwright-core';

const base = process.env.STORYBOOK_URL || 'http://localhost:6006';
const MINIMO = 7; // px en un cartel de 540 de ancho; abajo de esto ya no se lee en el celular
const largo = { nombre: 'Meetup de Aniversario y Posada', gancho: '¡Últimos lugares!', fecha: 'Miércoles 30 sep', hora: '10:30 AM', lugar: 'Centro Universitario · Auditorio 3', ciudad: 'Tlaquepaque', extras: ['Pizza y café'],
  speakers: [{ nombre: 'María Fernanda Hernández', alias: 'La Máquina de Estados', tema: 'Workshop · Step Functions a escala', luchador: { cuerpo: 'robusto', piel: 'oscura', trenza: true } }, { nombre: 'Lu Ñu', tema: 'Charla · S3', luchador: { cuerpo: 'agil', piel: 'clara', trenza: true } }] };
const casos = {
  muestra: {},
  largo: { evento: largo, funcion: 'SÚPER FUNCIÓN DE AÑO NUEVO', titular: 'SÚPER GRAN MEETUP', rival: 'LOS PERMISOS DE IAM', lema: 'Quien pierda documenta todo el Terraform' },
  solo: { evento: { ...largo, nombre: 'Meetup', gancho: '¡Hoy!', speakers: largo.speakers.slice(1) } },
  sinSpeakers: { evento: { nombre: 'Posada del UG', speakers: [], extras: [] } },
};
const propios = {
  VentanaMessenger: { mensajes: { mensajes: [{ de: 'UG Jalisco', grande: '¡Últimos 5 lugares disponibles!', txt: 'Workshop de Step Functions a escala con retas de arquitectura y kahoot al final' }, { zumbido: true }, { de: 'tú', txt: '¿puedo llevar a alguien del trabajo que apenas va empezando con la nube?' }, { de: 'UG Jalisco', txt: 'claro, trae a quien quieras, hay pizza, café de olla y lugar para todo el mundo' }, { de: 'tú', txt: '¿y necesito llevar mi compu?' }, { de: 'UG Jalisco', txt: 'sí, con una cuenta de prueba ya lista para no perder tiempo' }] } },
  Reproductor: { agenda: { actual: 6, evento: { agenda: [['10:30', 'Bienvenida, registro y código de conducta'], ['10:45', 'Step Functions a escala - María Fernanda Hernández'], ['11:30', 'Break'], ['11:45', 'S3 - Lu Ñu'], ['12:30', 'Retas de arquitectura por equipos con premios'], ['13:15', 'Kahoot'], ['13:40', 'Foto grupal y comida']].map(([hora, titulo]) => ({ hora, titulo })) } }, unaPista: { evento: { agenda: [{ hora: '7:00', titulo: 'Networking' }] } } },
  Rotulo: { menu: { menu: ['Workshop de Step Functions a escala', 'Retas de arquitectura', 'Café de olla', 'Kahoot', 'Networking'] } },
  Historieta: { dialogo: { serie: 'Las increíbles aventuras del User Group', dialogo: '¿Quién borró la tabla de producción un viernes a las seis de la tarde sin avisarle a nadie?' } } };
const indice = await fetch(`${base}/index.json`).then((r) => r.json()).catch(() => { console.error(`No encontré el Storybook en ${base}`); process.exit(1); });
const b = await chromium.launch({ channel: 'chrome' });
let fallas = 0;
await Promise.all(['CartelLucha', 'CartelSonidero', 'Rotulo', 'CartelVapor', 'Historieta', 'VentanaMessenger', 'Reproductor'].flatMap((componente) => Object.entries({ ...casos, ...propios[componente] }).map(async ([caso, args]) => {
  const { id } = Object.values(indice.entries).find((x) => x.type === 'story' && x.title.endsWith('/' + componente));
  const p = await b.newPage({ viewport: { width: 700, height: 800 } });
  const problemas = [];
  p.on('pageerror', (e) => problemas.push(e.message));
  await p.goto(`${base}/iframe.html?viewMode=story&id=${id}`, { waitUntil: 'networkidle' });
  await p.evaluate(({ id, args }) => window.__STORYBOOK_ADDONS_CHANNEL__.emit('updateStoryArgs', { storyId: id, updatedArgs: args }), { id, args: { ...args, escala: 1 } });
  await p.waitForFunction(() => document.querySelector('.ag-lz')?.offsetWidth === 540);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(500);
  problemas.push(...await p.evaluate((MINIMO) => {
    // ¿Este elemento pinta algo en ese punto? Las imágenes de personajes son transparentes casi en todos lados.
    const pinta = (h, x, y) => {
      if (h.tagName === 'IMG') {
        const r = h.getBoundingClientRect(), c = document.createElement('canvas'); c.width = c.height = 1;
        const g = c.getContext('2d'); g.drawImage(h, (-(x - r.left) * h.naturalWidth) / r.width, (-(y - r.top) * h.naturalHeight) / r.height, h.naturalWidth, h.naturalHeight);
        return g.getImageData(0, 0, 1, 1).data[3] > 40;
      }
      const s = getComputedStyle(h);
      return h instanceof SVGGeometryElement || s.backgroundColor !== 'rgba(0, 0, 0, 0)' || s.backgroundImage !== 'none';
    };
    const mal = [], lienzo = document.querySelector('.ag-lz').getBoundingClientRect();
    document.querySelectorAll('.ag-lz img').forEach((i) => { if (!i.naturalWidth) mal.push(`imagen rota: ${i.src}`); });
    const textos = document.createTreeWalker(document.querySelector('.ag-lz'), NodeFilter.SHOW_TEXT);
    for (let n; (n = textos.nextNode());) {
      const el = n.parentElement, t = n.data.trim();
      if (!t || el.closest('svg')) continue;
      const rango = document.createRange(); rango.selectNodeContents(n); const r = rango.getBoundingClientRect();
      if (r.left < lienzo.left + 4 || r.right > lienzo.right - 4) mal.push(`se sale del cartel: "${t}"`);
      if (parseFloat(getComputedStyle(el).fontSize) < MINIMO) mal.push(`ilegible (${getComputedStyle(el).fontSize}): "${t}"`);
      const tapa = [0.1, 0.5, 0.9].flatMap((x) => [0.3, 0.75].map((y) => {
        const px = r.left + r.width * x, py = r.top + r.height * y, pila = document.elementsFromPoint(px, py), yo = pila.findIndex((h) => h.contains(el));
        return pila.slice(0, yo < 0 ? undefined : yo).find((h) => !el.contains(h) && pinta(h, px, py));
      })).find(Boolean);
      if (tapa) mal.push(`tapado por .${tapa.className || tapa.tagName}: "${t}"`);
    }
    return mal;
  }, MINIMO));
  if (process.env.FOTOS) await p.locator('.ag-lz').screenshot({ path: `${process.env.FOTOS}/${componente}-${caso}.png` });
  fallas += problemas.length;
  console.log(`${problemas.length ? 'MAL' : 'ok '} ${componente} · ${caso}${problemas.map((x) => `\n      ${x}`).join('')}`);
  await p.close();
})));
await b.close();
process.exit(fallas ? 1 : 0);
