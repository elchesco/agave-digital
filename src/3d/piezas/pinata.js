// Piñata de siete picos con la insignia del UG al frente y atrás. Se balancea, y con "¡Dale!" se rompe
// en dulces, confeti y estrellitas, y a los pocos segundos se vuelve a armar.
import * as THREE from 'three';
import { azar, cl, rebote, formaHex } from '../motor.js';
import { TINTAS, listaColores } from '../tintas.js';
import { texturaLogo } from './insignia.js';

const POSADA = [TINTAS.rosa, TINTAS.naranja, TINTAS.amarillo, TINTAS.agave, TINTAS.jacaranda];

function texturaRayas(ctx, cols, dientes) {
  return ctx.textura(512, 512, (x, w, h) => {
    const n = cols.length * 2, bh = h / n;
    for (let b = 0; b < n; b++) {
      const y = b * bh;
      x.fillStyle = cols[b % cols.length]; x.fillRect(0, y, w, bh + 1);
      if (dientes) {
        x.fillStyle = 'rgba(0,0,0,.18)'; x.beginPath(); x.moveTo(0, y + bh);
        for (let i = 0; i <= w; i += 16) x.lineTo(i, y + bh - ((i / 16) % 2 ? 14 : 0));
        x.lineTo(w, y + bh); x.fill();
        x.fillStyle = 'rgba(255,255,255,.22)'; x.fillRect(0, y, w, 5);
      }
    }
  });
}

function texturaRelieve(ctx) {
  const t = ctx.textura(512, 512, (x, w, h) => {
    const n = 10, bh = h / n;
    for (let b = 0; b < n; b++) { const g = x.createLinearGradient(0, b * bh, 0, (b + 1) * bh); g.addColorStop(0, '#fff'); g.addColorStop(1, '#222'); x.fillStyle = g; x.fillRect(0, b * bh, w, bh); }
    x.strokeStyle = 'rgba(0,0,0,.5)'; x.lineWidth = 2;
    for (let b = 0; b < n; b++) for (let i = 0; i < w; i += 10) { x.beginPath(); x.moveTo(i, (b + 1) * bh); x.lineTo(i, (b + 1) * bh - bh * 0.6); x.stroke(); }
  });
  t.colorSpace = THREE.NoColorSpace;
  return t;
}

const texturaFleco = (ctx, c) => ctx.textura(256, 64, (x, w, h) => {
  x.fillStyle = c; x.fillRect(0, 0, w, h);
  x.fillStyle = 'rgba(255,255,255,.25)'; x.fillRect(0, 0, w, 8);
  x.globalCompositeOperation = 'destination-out';
  for (let i = 4; i < w; i += 9) x.fillRect(i, h * 0.3, 3, h);
});

/**
 * @param {object} o
 * @param {string[]|string} o.colores  Colores del papel (se reparten entre cuerpo y picos).
 * @param {string} o.logo              URL del logo para la insignia. Sin él se dibuja uno de reserva.
 * @param {number} o.picos             Número de picos (la tradicional lleva 7: los pecados capitales).
 * @param {number} o.balanceo          0 = quieta, 1 = normal, 2 = con viento.
 * @param {number} o.romperEn          Segundo en que se rompe sola; se repite en bucle (para videos y carteles).
 *                                     Sin él, solo se rompe con "¡Dale!".
 */
export function pinata({ colores = POSADA, logo, picos = 7, balanceo = 1, romperEn } = {}) {
  return (ctx) => {
    const cols = listaColores(colores, POSADA);
    const rnd = azar(2026);
    const objeto = new THREE.Group();
    const pivote = new THREE.Group();
    pivote.position.y = 470;
    objeto.add(pivote);
    const cuerpoG = new THREE.Group();
    const giro = new THREE.Group();
    cuerpoG.add(giro);
    pivote.add(cuerpoG);
    const L = 500;
    cuerpoG.position.y = -L;
    const cuerda = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.5, 1, 8), ctx.mat(TINTAS.cantera, { roughness: 0.9 }));
    cuerda.scale.y = L - 100;
    cuerda.position.y = -(L - 100) / 2;
    pivote.add(cuerda);

    const relieve = texturaRelieve(ctx);
    const cuerpo = new THREE.Mesh(new THREE.SphereGeometry(104, 48, 32), ctx.mat(0xffffff, { map: texturaRayas(ctx, cols, true), bumpMap: relieve, bumpScale: 3, roughness: 0.85 }));
    giro.add(cuerpo);

    // Insignia al frente y atrás
    const tex = texturaLogo(ctx, logo);
    tex.repeat.set(1 / 188, 1 / 217); tex.offset.set(0.5, 0.5);
    const geoInsignia = new THREE.ExtrudeGeometry(formaHex(108.5), { depth: 12, bevelEnabled: true, bevelThickness: 4, bevelSize: 4, bevelSegments: 3, curveSegments: 1 });
    const matsInsignia = [new THREE.MeshStandardMaterial({ color: 0x202020, map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.9, roughness: 0.55, metalness: 0.1 }), ctx.mat(TINTAS.jacaranda, { roughness: 0.35, metalness: 0.3 })];
    const insignias = [0, 1].map((s) => { const b = new THREE.Mesh(geoInsignia, matsInsignia); b.position.z = s ? -92 : 92; if (s) b.rotation.y = Math.PI; giro.add(b); return b; });

    // Picos con flecos y borlas
    const conos = [];
    const CH = 185, CR = 50;
    for (let k = 0; k < picos; k++) {
      const g = new THREE.Group();
      const ang = Math.PI / 2 + Math.PI / picos + (k * 2 * Math.PI) / picos;
      g.rotation.z = ang - Math.PI / 2;
      const inclina = new THREE.Group(); inclina.rotation.x = (k % 2 ? 1 : -1) * 0.14; g.add(inclina);
      const base = new THREE.Group(); base.position.y = 78; inclina.add(base);
      const cg = new THREE.ConeGeometry(CR, CH, 40, 6); cg.translate(0, CH / 2, 0);
      const col = cols[k % cols.length], alt = [TINTAS.cantera, TINTAS.amarillo, TINTAS.agave, TINTAS.rosa][k % 4];
      base.add(new THREE.Mesh(cg, ctx.mat(0xffffff, { map: texturaRayas(ctx, [col, col, alt], true), bumpMap: relieve, bumpScale: 2.5, roughness: 0.8 })));
      [52, 96, 140].forEach((hh, j) => {
        const r = CR * (1 - hh / CH);
        const f = new THREE.Mesh(new THREE.CylinderGeometry(r + 1.5, r + 10, 18, 36, 1, true),
          new THREE.MeshStandardMaterial({ map: texturaFleco(ctx, j % 2 ? alt : '#ffffff'), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.85 }));
        f.position.y = hh - 6; base.add(f);
      });
      const borla = new THREE.Group(); borla.position.y = CH; base.add(borla);
      const tiras = [];
      for (let f = -2; f <= 2; f++) {
        const pg = new THREE.PlaneGeometry(10, 88); pg.translate(0, 44, 0);
        const tira = new THREE.Mesh(pg, new THREE.MeshStandardMaterial({ color: cols[(k + f + 10) % cols.length], side: THREE.DoubleSide, roughness: 0.7 }));
        tira.rotation.z = f * 0.32; tira.rotation.y = f * 0.6; borla.add(tira); tiras.push(tira);
      }
      giro.add(g);
      conos.push({ g, ang, tiras, k });
    }

    // Dulces, confeti y estrellitas (se crean una vez y se reciclan)
    const estrella = new THREE.Shape();
    for (let i = 0; i < 10; i++) { const a = (Math.PI * i) / 5 + Math.PI / 2, r = i % 2 ? 7 : 16; if (i) estrella.lineTo(r * Math.cos(a), r * Math.sin(a)); else estrella.moveTo(r * Math.cos(a), r * Math.sin(a)); }
    estrella.closePath();
    const geoEstrella = new THREE.ExtrudeGeometry(estrella, { depth: 5, bevelEnabled: false });
    const geoBola = new THREE.SphereGeometry(12, 14, 10), geoPunta = new THREE.ConeGeometry(10, 15, 10), geoPapel = new THREE.PlaneGeometry(16, 9);
    const colsDulce = [...cols, '#ffffff'];
    const particulas = [];
    const lluvia = new THREE.Group();
    objeto.add(lluvia);
    for (let i = 0; i < 120; i++) {
      const tipo = i % 3;
      const col = colsDulce[i % colsDulce.length];
      let o;
      if (tipo === 0) {
        o = new THREE.Group();
        const m = ctx.mat(col, { roughness: 0.25, metalness: 0.2 });
        o.add(new THREE.Mesh(geoBola, m));
        [-1, 1].forEach((s) => { const c = new THREE.Mesh(geoPunta, m); c.rotation.z = (s * Math.PI) / 2; c.position.x = s * 17; o.add(c); });
      } else if (tipo === 1) o = new THREE.Mesh(geoPapel, ctx.mat(col, { side: THREE.DoubleSide, roughness: 0.6 }));
      else o = new THREE.Mesh(geoEstrella, ctx.mat(TINTAS.amarillo, { emissive: TINTAS.amarillo, emissiveIntensity: 0.6, roughness: 0.3 }));
      o.visible = false;
      lluvia.add(o);
      const a = rnd() * Math.PI * 2, el = (rnd() - 0.2) * Math.PI * 0.6, v = 600 + rnd() * 1000;
      particulas.push({ o, vx: Math.cos(a) * Math.cos(el) * v, vy: Math.abs(Math.sin(a)) * v * 0.8 + 300, vz: 300 + rnd() * 900, sx: (rnd() - 0.5) * 14, sy: (rnd() - 0.5) * 14, s: 0.8 + rnd() * 0.7 });
    }

    const VUELVE = 4.2;
    const periodo = romperEn != null ? romperEn + VUELVE : Infinity;
    let golpe = romperEn ?? null;
    let rearmada = -10;

    return {
      objeto,
      encuadre: { ancho: 800, alto: 1000 },
      bloom: 0.35,
      poster: romperEn != null ? romperEn + 0.45 : 2.2,
      duracion: romperEn != null ? periodo : 6,
      acciones: romperEn != null ? [] : [{ id: 'romper', etiqueta: '¡Dale!' }],
      // Un golpe tarda medio segundo en llegar: la piñata se sacude y luego revienta.
      accion(id, t) { if (id === 'romper' && (golpe == null || t - golpe > VUELVE)) golpe = t + 0.45; },
      actualizar(tReal) {
        const t = romperEn != null ? tReal % periodo : tReal;
        const entrada = rebote(cl((t - 0.1) / 1.0));
        pivote.position.y = 470 + (1 - entrada) * 900;
        let u = golpe == null ? -1 : t - golpe;
        if (u > VUELVE && romperEn == null) { golpe = null; rearmada = t; u = -1; }
        // balanceo y sacudida antes del golpe
        let vaiven = Math.sin(t * 2.4) * 0.09 * balanceo;
        if (u >= -0.9 && u < 0 && golpe != null) { const s = cl((t - (golpe - 0.9)) / 0.9); vaiven += Math.sin(t * 46) * 0.2 * s * s; }
        pivote.rotation.z = vaiven;
        giro.rotation.y = Math.sin(t * 0.85) * 0.45 * Math.max(0.3, balanceo);
        giro.rotation.x = Math.sin(t * 1.3) * 0.08 * balanceo;
        conos.forEach((c) => c.tiras.forEach((r, j) => { r.rotation.x = Math.sin(t * 3 + j + c.k) * 0.25 * Math.max(0.4, balanceo); }));
        const rearma = rebote(cl((t - rearmada) / 0.8));
        cuerpoG.scale.setScalar(Math.max(0.001, t - rearmada < 0.8 ? rearma : 1));
        const rota = u >= 0;
        cuerpo.visible = insignias[0].visible = insignias[1].visible = !rota || u < 0.06;
        cuerda.visible = !rota || u < 0.05;
        conos.forEach((c) => {
          if (rota) {
            const d = 900 * u;
            c.g.position.set(Math.cos(c.ang) * d, Math.sin(c.ang) * d - 1500 * u * u, 600 * u);
            c.g.rotation.x = u * (c.k % 2 ? 5 : -4);
            c.g.rotation.y = u * 3;
            c.g.visible = u < 1.6;
          } else {
            c.g.position.set(0, 0, 0); c.g.rotation.x = 0; c.g.rotation.y = 0; c.g.visible = true;
          }
        });
        const cy = 470 - L;
        particulas.forEach((p) => {
          if (!rota || u > 3) { p.o.visible = false; return; }
          p.o.visible = true;
          p.o.position.set(p.vx * u * 0.6, cy + p.vy * u * 0.6 - 1250 * u * u, p.vz * u * 0.6);
          p.o.rotation.set(p.sx * u, p.sy * u, u * 3);
          p.o.scale.setScalar(p.s * cl(1 - (u - 2.3) / 0.7) + 0.001);
        });
      },
    };
  };
}

