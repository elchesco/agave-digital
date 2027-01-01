// Hornea los personajes de las ediciones en caricatura (src/<edición>/*.webp) desde los shaders de esta carpeta.
// personajes.frag modela y colorea; linea.frag traza el contorno. Necesita Google Chrome.
// Correr: npm run personajes            (todo)
//         npm run personajes -- dj      (solo los archivos cuyo nombre contenga "dj")
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright-core';

const aqui = (f) => new URL(f, import.meta.url);
const TONOS = {
  rosa: { base: '#E5397F', trim: '#FFF1CF', suit: '#40307A' },
  jacaranda: { base: '#7C55D6', trim: '#FFD23F', suit: '#1F7F7A' },
  agave: { base: '#1FA596', trim: '#FFF1CF', suit: '#B32C5A' },
  naranja: { base: '#F28A1E', trim: '#FFF1CF', suit: '#2A4A8F' },
};
const PIELES = { clara: '#F6C9A0', media: '#E39966', morena: '#B56B43', oscura: '#7D452E' };
const CUERPOS = ['fuerte', 'agil', 'robusto'], MOTIVOS = ['circuito', 'hexagono', 'calavera'];
const LADOS = { izq: { pose: 0, yaw: 0.38, pan: [-0.15, -1.05] }, der: { pose: 1, yaw: -0.38, pan: [0, -1.05] } };
const figura = { w: 860, h: 860, ss: 4, zoom: 5.2, linea: 3.6 }, cabeza = { solo: 1, yaw: 0.38, w: 480, h: 640, ss: 4, zoom: 2.95, pan: [0, -0.06], linea: 4 };
// La piel y la trenza van en capas aparte: así cualquier máscara combina con cualquier persona sin hornear todas las mezclas.
const jobs = [{ out: 'bicho', q: 2, w: 1500, h: 1060, ss: 3, zoom: 6.6, pan: [0, -0.9], linea: 4.4 },
  { dir: 'sonidero', out: 'dj', q: 3, w: 1300, h: 1150, ss: 3, zoom: 5.7, pan: [0, -0.9], linea: 4.2 },
  { dir: 'sonidero', out: 'bafle', q: 4, w: 520, h: 1100, ss: 3, zoom: 5.6, pan: [0.05, 0], linea: 4.2 },
  { dir: 'rotulo', out: 'pulpo', q: 5, w: 1560, h: 1120, ss: 3, zoom: 5.6, pan: [0, -0.28], linea: 4.4 },
  { dir: 'vapor', out: 'minerva', q: 6, w: 1600, h: 1180, ss: 3, zoom: 6.34, pan: [0, -0.74], linea: 4.5 },
  { dir: 'historieta', out: 'heroina', q: 7, yaw: 0.28, piel: '#B56B43', w: 1560, h: 1020, ss: 3, zoom: 4.9, pan: [0.55, -0.7], linea: 4.5 },
  { dir: 'historieta', out: 'retrato', q: 7, pose: 1, yaw: -0.3, piel: '#B56B43', w: 900, h: 540, ss: 4, zoom: 2.75, pan: [-0.66, -0.02], linea: 3.6 },
  { dir: 'historieta', out: 'servidor', q: 8, w: 800, h: 700, ss: 3, zoom: 6.5, pan: [0, 0.12], linea: 4.2 }];
for (const [lado, l] of Object.entries(LADOS)) CUERPOS.forEach((c, cuerpo) => {
  const f = { ...figura, ...l, cuerpo };
  for (const [tono, t] of Object.entries(TONOS)) MOTIVOS.forEach((m, mot) => jobs.push({ ...f, ...t, mot, capa: 1, out: `${lado}-${c}-${tono}-${m}` }));
  for (const [piel, hexPiel] of Object.entries(PIELES)) jobs.push({ ...f, piel: hexPiel, capa: 2, out: `piel-${lado}-${c}-${piel}` });
  jobs.push({ ...f, trenza: 1, capa: 3, out: `trenza-${lado}-${c}` });
});
for (const [tono, t] of Object.entries(TONOS)) MOTIVOS.forEach((m, mot) => jobs.push({ ...cabeza, ...t, mot, capa: 1, out: `mascara-${tono}-${m}` }));
for (const [piel, hexPiel] of Object.entries(PIELES)) jobs.push({ ...cabeza, piel: hexPiel, capa: 2, out: `mascara-piel-${piel}` });

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const s1 = readFileSync(aqui('personajes.frag'), 'utf8'), s2 = readFileSync(aqui('linea.frag'), 'utf8');
const b = await chromium.launch({ channel: 'chrome', args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const p = await b.newPage();
for (const j of jobs.filter((x) => x.out.includes(process.argv[2] || ''))) {
  const W = j.w, H = j.h, SS = j.ss;
  const url = await p.evaluate(async ({ s1, s2, W, H, SS, j, cols }) => {
    const c = document.createElement('canvas'); const w = c.width = W * SS, h = c.height = H * SS; const g = c.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false, premultipliedAlpha: true });
    g.getExtension('EXT_color_buffer_float');
    const sh = (t, s) => { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(x)); return x; };
    const prog = s => { const r = g.createProgram(); g.attachShader(r, sh(g.VERTEX_SHADER, '#version 300 es\nlayout(location=0) in vec2 a;void main(){gl_Position=vec4(a,0,1);}')); g.attachShader(r, sh(g.FRAGMENT_SHADER, s)); g.linkProgram(r); if (!g.getProgramParameter(r, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(r)); return r; };
    const P1 = prog(s1), P2 = prog(s2);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
    const tex = (f) => { const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texStorage2D(g.TEXTURE_2D, 1, f, w, h); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.NEAREST); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.NEAREST); return t; };
    const tC = tex(g.RGBA8), tA = tex(g.RGBA32F), fb = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, fb); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, tC, 0); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT1, g.TEXTURE_2D, tA, 0); g.drawBuffers([g.COLOR_ATTACHMENT0, g.COLOR_ATTACHMENT1]);
    const u = (q, n) => g.getUniformLocation(q, n); g.viewport(0, 0, w, h); g.useProgram(P1);
    g.uniform2f(u(P1, 'uRes'), w, h); g.uniform1i(u(P1, 'uQ'), j.q || 0); g.uniform1i(u(P1, 'uMot'), j.mot || 0); g.uniform1i(u(P1, 'uPose'), j.pose || 0); g.uniform1i(u(P1, 'uSolo'), j.solo || 0); g.uniform1i(u(P1, 'uCuerpo'), j.cuerpo || 0); g.uniform1i(u(P1, 'uTrenza'), j.trenza || 0); g.uniform3f(u(P1, 'uPiel'), ...cols[3]); g.uniform1f(u(P1, 'uYaw'), j.yaw ?? .4); g.uniform1f(u(P1, 'uZoom'), j.zoom || 5); g.uniform2f(u(P1, 'uPan'), ...(j.pan || [0, -1.2])); g.uniform3f(u(P1, 'uBase'), ...cols[0]); g.uniform3f(u(P1, 'uTrim'), ...cols[1]); g.uniform3f(u(P1, 'uSuit'), ...cols[2]);
    g.enable(g.SCISSOR_TEST); const T = 256; for (let y = 0; y < h; y += T) for (let x = 0; x < w; x += T) { g.scissor(x, y, T, T); g.drawArrays(g.TRIANGLES, 0, 3); g.finish(); }
    g.disable(g.SCISSOR_TEST); g.bindFramebuffer(g.FRAMEBUFFER, null); g.useProgram(P2); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, tC); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, tA); g.uniform1i(u(P2, 'tC'), 0); g.uniform1i(u(P2, 'tA'), 1); g.uniform2f(u(P2, 'uRes'), w, h); g.uniform1i(u(P2, 'uCapa'), j.capa || 0); g.uniform1f(u(P2, 'uR'), (j.linea || 4) * SS * W / j.w); g.drawArrays(g.TRIANGLES, 0, 3); g.finish();
    const d = document.createElement('canvas'); d.width = W; d.height = H; const x = d.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, W, H);
    // Con la GPU saturada el contexto se pierde y el lienzo queda vacío: mejor tronar que pisar el arte bueno.
    if (g.isContextLost() || !x.getImageData(0, 0, W, H).data.some((v, i) => i % 4 === 3 && v)) throw new Error(`${j.out} salió vacío; vuelve a correrlo solo`);
    return d.toDataURL('image/webp', 0.92);
  }, { s1, s2, W, H, SS, j, cols: [j.base || '#E5397F', j.trim || '#FFF1CF', j.suit || '#3A2A66', j.piel || '#E39966'].map(hex) });
  writeFileSync(aqui(`../../src/${j.dir || 'lucha'}/${j.out}.webp`), Buffer.from(url.split(',')[1], 'base64'));
  console.log(j.out);
}
await b.close();
