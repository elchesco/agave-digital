// Insignia 3D: el logo del UG en una placa hexagonal con canto metálico, como moneda de dos caras.
import * as THREE from 'three';
import { formaHex, cl, rebote } from '../motor.js';
import { TINTAS } from '../tintas.js';

/** Logo de reserva (cuando no se pasa `logo`): hexágono noche con borde jacaranda y "AWS UG". */
export function dibujarLogoReserva(x, w, h) {
  const r = h / 2;
  const hex = (rad) => { x.beginPath(); for (let i = 0; i < 6; i++) { const a = (Math.PI / 3) * i - Math.PI / 2; x.lineTo(w / 2 + rad * Math.cos(a), h / 2 + rad * Math.sin(a)); } x.closePath(); };
  hex(r); x.fillStyle = TINTAS.jacaranda; x.fill();
  hex(r * 0.9); x.fillStyle = TINTAS.noche; x.fill();
  x.fillStyle = '#ffffff'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.font = `800 ${Math.round(h * 0.2)}px Montserrat, "Arial Black", sans-serif`;
  x.fillText('AWS UG', w / 2, h * 0.47);
  x.font = `700 ${Math.round(h * 0.075)}px Montserrat, Arial, sans-serif`;
  x.fillStyle = TINTAS.jacaranda;
  x.fillText('JALISCO', w / 2, h * 0.63);
}

/**
 * Textura del logo sobre fondo noche (el PNG del logo es transparente por dentro).
 * Sin `logo` dibuja el de reserva.
 */
export function texturaLogo(ctx, logo) {
  const tex = ctx.textura(866, 1000, (x, w, h) => {
    x.fillStyle = TINTAS.noche; x.fillRect(0, 0, w, h);
    if (!logo) dibujarLogoReserva(x, w, h);
  });
  if (logo) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const c = tex.image;
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      tex.needsUpdate = true;
      ctx.invalidar();
    };
    img.onerror = () => console.warn(`[Agave 3D] no se pudo cargar el logo ${logo}`);
    img.src = logo;
  }
  return tex;
}

/** Crea la placa (dos mitades espalda con espalda para que el logo se lea derecho por ambos lados). */
export function placaLogo(ctx, { logo, radio = 220, grosor = 36, canto = TINTAS.jacaranda } = {}) {
  const tex = texturaLogo(ctx, logo);
  tex.repeat.set(1 / (radio * Math.sqrt(3)), 1 / (2 * radio));
  tex.offset.set(0.5, 0.5);
  const geo = new THREE.ExtrudeGeometry(formaHex(radio), {
    depth: grosor / 2, bevelEnabled: true, bevelThickness: grosor * 0.16, bevelSize: grosor * 0.16, bevelSegments: 4, curveSegments: 1,
  });
  const mats = [
    // La cara emite el logo para que se lea con sus colores; la luz solo le da brillo.
    new THREE.MeshStandardMaterial({ color: 0x202020, map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.9, roughness: 0.55, metalness: 0.1 }),
    new THREE.MeshStandardMaterial({ color: canto, roughness: 0.3, metalness: 0.55 }),
  ];
  const placa = new THREE.Group();
  const frente = new THREE.Mesh(geo, mats);
  const reverso = new THREE.Mesh(geo, mats);
  reverso.rotation.y = Math.PI;
  placa.add(frente, reverso);
  return placa;
}

/**
 * @param {object} o
 * @param {string} o.logo   URL del logo (ug-jalisco.png). Sin él se dibuja uno de reserva.
 * @param {string} o.canto  Color del canto.
 * @param {'vaiven'|'moneda'|'quieta'} o.giro
 */
export function insignia({ logo, canto = TINTAS.jacaranda, giro = 'vaiven', grosor = 36 } = {}) {
  return (ctx) => {
    const R = 220;
    const objeto = new THREE.Group();
    const placa = placaLogo(ctx, { logo, radio: R, grosor, canto });
    objeto.add(placa);
    return {
      objeto,
      encuadre: { ancho: R * 2.3, alto: R * 2.5 },
      bloom: 0.25,
      poster: 1.6,
      duracion: giro === 'moneda' ? Math.PI * 2 / 1.2 : 8,
      actualizar(t) {
        const entrada = rebote(cl(t / 0.9));
        placa.scale.setScalar(Math.max(0.001, entrada));
        placa.position.y = Math.sin(t * 1.2) * 10;
        if (giro === 'moneda') placa.rotation.set(0.12, t * 1.2, 0);
        else if (giro === 'vaiven') placa.rotation.set(Math.sin(t * 0.7) * 0.12, Math.sin(t * 0.8) * 0.55, 0);
        else placa.rotation.set(0.08, -0.25, 0);
      },
    };
  };
}
