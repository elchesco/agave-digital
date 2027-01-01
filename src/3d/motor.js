// Motor 3D de Agave Digital: un renderer de three.js con bloom, las luces de la marca y una cámara
// que encuadra cada pieza. No sabe nada de React: sirve igual en el Storybook que en un script de video.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { CopyShader } from 'three/addons/shaders/CopyShader.js';
import { TINTAS } from './tintas.js';

export const FOV = 35;
const TAN = Math.tan((FOV / 2) * Math.PI / 180);

// ---------- utilidades para las piezas ----------
export const cl = (x) => Math.max(0, Math.min(1, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const easeOut = (x) => 1 - Math.pow(1 - x, 3);
export const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const rebote = (x) => { const c = 1.7; const y = x - 1; return 1 + (c + 1) * y * y * y + c * y * y; };

/** Generador pseudoaleatorio con semilla: la misma pieza se ve igual en cada render y en cada video. */
export function azar(semilla = 2026) {
  let s = semilla % 2147483647 || 1;
  return () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
}

/** El mismo color más oscuro (k = cuánto se oscurece, 0 a 1). Para piezas que emiten luz. */
export function oscuro(color, k = 0.5) {
  return new THREE.Color(color).multiplyScalar(1 - k);
}

/** Hexágono con punta arriba, como el logo del UG. */
export function formaHex(radio, hueco = 0) {
  const s = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i + Math.PI / 2;
    const x = radio * Math.cos(a), y = radio * Math.sin(a);
    if (i) s.lineTo(x, y); else s.moveTo(x, y);
  }
  s.closePath();
  if (hueco > 0) {
    const h = new THREE.Path();
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i + Math.PI / 2;
      const x = hueco * Math.cos(a), y = hueco * Math.sin(a);
      if (i) h.lineTo(x, y); else h.moveTo(x, y);
    }
    h.closePath();
    s.holes.push(h);
  }
  return s;
}

/** Libera geometrías, materiales y texturas de un objeto y sus hijos. */
export function liberar(objeto) {
  objeto.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
    mats.forEach((m) => {
      ['map', 'bumpMap', 'emissiveMap', 'alphaMap', 'roughnessMap', 'normalMap'].forEach((k) => m[k] && m[k].dispose());
      m.dispose();
    });
  });
}

/**
 * Junta varias piezas en una escena. Cada elemento es una pieza o [pieza, { x, y, z, escala, giro }].
 * `encuadre` es el área que la cámara debe mostrar completa.
 */
export function componer(elementos, { encuadre = { ancho: 1200, alto: 900 }, bloom } = {}) {
  return (ctx) => {
    const objeto = new THREE.Group();
    const hijos = elementos.filter(Boolean).map((el) => {
      const [fabrica, pos = {}] = Array.isArray(el) ? el : [el];
      const inst = fabrica(ctx);
      const g = new THREE.Group();
      g.position.set(pos.x || 0, pos.y || 0, pos.z || 0);
      g.scale.setScalar(pos.escala || 1);
      g.rotation.z = pos.giro || 0;
      g.add(inst.objeto);
      objeto.add(g);
      return inst;
    });
    const acciones = [];
    hijos.forEach((h) => (h.acciones || []).forEach((a) => { if (!acciones.some((b) => b.id === a.id)) acciones.push(a); }));
    return {
      objeto,
      encuadre,
      bloom: bloom ?? Math.max(...hijos.map((h) => h.bloom ?? 0)),
      poster: Math.max(...hijos.map((h) => h.poster ?? 0)),
      duracion: Math.max(...hijos.map((h) => h.duracion ?? 6)),
      acciones,
      accion: (id, t) => hijos.forEach((h) => h.accion && h.accion(id, t)),
      actualizar: (t, dt) => hijos.forEach((h) => h.actualizar && h.actualizar(t, dt)),
      liberar: () => hijos.forEach((h) => h.liberar && h.liberar()),
    };
  };
}

// ---------- fondo ----------
function texturaFondo() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(256, 215, 10, 256, 256, 360);
  g.addColorStop(0, '#2a1a5e'); g.addColorStop(0.45, '#160e38'); g.addColorStop(1, '#0b0919');
  x.fillStyle = g; x.fillRect(0, 0, 512, 512);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function crearEstrellas() {
  const r = azar(77);
  const grupo = new THREE.Group();
  const capas = [];
  for (let g = 0; g < 3; g++) {
    const pos = [];
    for (let i = 0; i < 70; i++) pos.push((r() - 0.5) * 9000, (r() - 0.5) * 6000, -4000 + r() * 600);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    const m = new THREE.PointsMaterial({ color: 0xffffff, size: 9 + g * 4, transparent: true, opacity: 0.6, sizeAttenuation: true, depthWrite: false });
    const p = new THREE.Points(geo, m);
    grupo.add(p);
    capas.push(m);
  }
  return { grupo, capas };
}

// ---------- motor ----------
/**
 * Crea el motor sobre un <canvas>. Lanza un error si el navegador no tiene WebGL.
 * fondo: 'noche' | 'estrellas' | un color.
 */
export function crearMotor(canvas, { fondo = 'noche', bloom = 0.6 } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 10, 20000);

  const rt = new THREE.WebGLRenderTarget(2, 2, { samples: 4, type: THREE.HalfFloatType });
  const composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));
  // El bloom va después de pasar a sRGB: así brilla solo lo que brilla y el fondo se queda noche
  // (en espacio lineal el halo se aclara al codificarse y lava toda la escena).
  composer.addPass(new OutputPass());
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(256, 256), bloom, 0.35, 0.82);
  composer.addPass(bloomPass);
  // Copia final sin conversión de color (los valores ya están en sRGB).
  composer.addPass(new ShaderPass(CopyShader));

  // Luces de la marca: clave cálida, relleno rosa y contraluz agave.
  scene.add(new THREE.AmbientLight(0x8877cc, 1.1));
  const clave = new THREE.DirectionalLight(0xfff1dd, 2.8); clave.position.set(-600, 900, 1600); scene.add(clave);
  const relleno = new THREE.DirectionalLight(0xff5fae, 0.9); relleno.position.set(900, -200, 800); scene.add(relleno);
  const contra = new THREE.DirectionalLight(0x2ee6c5, 1.6); contra.position.set(200, 600, -1200); scene.add(contra);

  const estrellas = crearEstrellas();
  let fondoTex = null;
  const texturas = new Set();

  const estado = { ancho: 2, alto: 2, aspecto: 1, encuadre: { ancho: 1000, alto: 1000 }, distancia: 1000, orbita: false, pieza: null, invalidar: () => {} };

  function ponerFondo(valor) {
    scene.remove(estrellas.grupo);
    if (valor === 'estrellas') {
      if (!fondoTex) fondoTex = texturaFondo();
      scene.background = fondoTex;
      scene.add(estrellas.grupo);
    } else {
      scene.background = new THREE.Color(valor === 'noche' || !valor ? TINTAS.noche : valor);
    }
  }
  ponerFondo(fondo);

  function ponerBloom(fuerza) {
    bloomPass.strength = fuerza;
    bloomPass.enabled = fuerza > 0.001;
  }
  ponerBloom(bloom);

  function encuadrar() {
    const { ancho, alto } = estado.encuadre;
    const medio = Math.max(alto / 2, ancho / 2 / estado.aspecto);
    estado.distancia = medio / TAN;
    camera.aspect = estado.aspecto;
    camera.near = Math.max(1, estado.distancia * 0.02);
    camera.far = estado.distancia * 6 + 6000;
    if (estado.orbita) camera.position.setLength(estado.distancia);
    else camera.position.set(0, 0, estado.distancia);
    camera.updateProjectionMatrix();
  }

  function tamano(ancho, alto, pixelRatio) {
    if (pixelRatio) renderer.setPixelRatio(pixelRatio);
    estado.ancho = Math.max(2, Math.round(ancho));
    estado.alto = Math.max(2, Math.round(alto));
    estado.aspecto = estado.ancho / estado.alto;
    renderer.setSize(estado.ancho, estado.alto, false);
    composer.setPixelRatio(renderer.getPixelRatio());
    composer.setSize(estado.ancho, estado.alto);
    encuadrar();
  }

  /** Contexto que recibe cada pieza al construirse. */
  const ctx = {
    THREE,
    camera,
    renderer,
    invalidar: () => estado.invalidar(),
    reencuadrar: () => { if (estado.pieza) { estado.encuadre = estado.pieza.encuadre; encuadrar(); estado.invalidar(); } },
    mat: (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0.05, ...o }),
    textura(ancho, alto, dibujar) {
      const c = document.createElement('canvas');
      c.width = ancho; c.height = alto;
      dibujar(c.getContext('2d'), ancho, alto);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      texturas.add(t);
      return t;
    },
    cargarTextura(url) {
      const t = new THREE.TextureLoader().load(url, () => estado.invalidar(), undefined, () => console.warn(`[Agave 3D] no se pudo cargar ${url}`));
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      texturas.add(t);
      return t;
    },
  };

  function quitarPieza() {
    const p = estado.pieza;
    if (!p) return;
    scene.remove(p.objeto);
    if (p.liberar) p.liberar();
    liberar(p.objeto);
    p.muerta = true;
    estado.pieza = null;
    texturas.forEach((t) => t.dispose());
    texturas.clear();
  }

  return {
    renderer, scene, camera, composer, ctx,
    get canvas() { return renderer.domElement; },
    get pieza() { return estado.pieza; },
    get distancia() { return estado.distancia; },
    get medidas() { return [estado.ancho, estado.alto, renderer.getPixelRatio()]; },
    set alInvalidar(fn) { estado.invalidar = fn; },
    set orbita(v) { estado.orbita = v; encuadrar(); },
    tamano,
    ponerFondo,
    ponerBloom,
    /** Cambia la pieza en escena. Devuelve la instancia. */
    ponerPieza(fabrica) {
      quitarPieza();
      const inst = fabrica(ctx);
      estado.pieza = inst;
      scene.add(inst.objeto);
      estado.encuadre = inst.encuadre || { ancho: 1000, alto: 1000 };
      encuadrar();
      return inst;
    },
    /** Dibuja el instante t (segundos). vaiven mueve la cámara apenas, como si estuviera en mano. */
    render(t, dt = 0, { vaiven = true } = {}) {
      const p = estado.pieza;
      if (p && p.actualizar) p.actualizar(t, dt);
      if (estrellas.grupo.parent) estrellas.capas.forEach((m, g) => { m.opacity = 0.35 + 0.35 * (0.5 + 0.5 * Math.sin(t * (1.3 + g * 0.7) + g * 2)); });
      if (!estado.orbita) {
        const d = estado.distancia;
        camera.position.set(vaiven ? Math.sin(t * 0.25) * d * 0.018 : 0, vaiven ? Math.cos(t * 0.21) * d * 0.01 : 0, d);
        camera.lookAt(0, 0, 0);
      }
      composer.render();
    },
    /** Ejecuta fn con el canvas a otro tamaño (para exportar) y lo regresa después. */
    conTamano(ancho, alto, fn) {
      const antes = [estado.ancho, estado.alto, renderer.getPixelRatio()];
      tamano(ancho, alto, 1);
      try { return fn(); } finally { tamano(...antes); }
    },
    liberar() {
      quitarPieza();
      liberar(estrellas.grupo);
      if (fondoTex) fondoTex.dispose();
      texturas.forEach((t) => t.dispose());
      composer.dispose?.();
      rt.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
