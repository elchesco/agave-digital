// <Escena3D>: monta el motor en un canvas, anima la pieza y ofrece descargar PNG y video.
import React, { useEffect, useRef, useState } from 'react';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { crearMotor } from './motor.js';
import './escena3d.css';

const ASPECTOS = { '16/9': 16 / 9, '1/1': 1, '4/5': 4 / 5, '9/16': 9 / 16, '3/1': 3 };

/** Medidas de exportación: el lado corto mide `corto` px (pares, para que el video codifique). */
function medidasExport(aspecto, corto) {
  const a = ASPECTOS[aspecto] || 16 / 9;
  const par = (n) => Math.round(n / 2) * 2;
  return a >= 1 ? [par(corto * a), corto] : [corto, par(corto / a)];
}

function bajar(blob, nombre) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = nombre;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function formatoVideo() {
  if (typeof MediaRecorder === 'undefined') return null;
  const tipos = ['video/mp4;codecs=avc1.640028', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'];
  return tipos.find((t) => MediaRecorder.isTypeSupported(t)) || null;
}

/**
 * Escena 3D de Agave Digital.
 * - `pieza`: una fábrica de pieza (por ejemplo `pinata({...})` o `componer([...])`).
 * - `tiempo`: fija el instante que se dibuja (no anima). Útil para carteles y pruebas.
 * - Con "reducir movimiento" activo en el sistema se muestra un cuadro fijo y un botón para animar.
 */
export function Escena3D({
  pieza,
  aspecto = '16/9',
  fondo = 'noche',
  bloom,
  tiempo,
  pausado = false,
  velocidad = 1,
  camaraLibre = false,
  descargable = false,
  nombre = 'agave-digital-3d',
  etiqueta = 'Escena 3D de Agave Digital',
  className = '',
  style,
}) {
  const caja = useRef(null);
  const lienzo = useRef(null);
  const motor = useRef(null);
  const props = useRef({});
  const estado = useRef({ t: 0, visible: true, sucio: true, grabando: false, ultimo: 0 });
  const [error, setError] = useState(null);
  const [acciones, setAcciones] = useState([]);
  const [reducido, setReducido] = useState(false);
  const [animarIgual, setAnimarIgual] = useState(false);
  const [grabando, setGrabando] = useState(0);
  const [aviso, setAviso] = useState('');

  const tFijo = tiempo === '' || tiempo == null || Number.isNaN(Number(tiempo)) ? undefined : Number(tiempo);
  props.current = { tiempo: tFijo, pausado, velocidad, camaraLibre, reducido, animarIgual };

  // Motor: se crea una vez por canvas.
  useEffect(() => {
    // El canvas se crea aquí (y no en el JSX) para que cada montaje tenga un contexto WebGL nuevo:
    // al desmontar se libera el contexto y ese canvas ya no sirve.
    const canvas = document.createElement('canvas');
    canvas.className = 'ag3d-lienzo';
    lienzo.current.appendChild(canvas);
    let m;
    try {
      m = crearMotor(canvas, { fondo, bloom: bloom ?? 0.6 });
    } catch (e) {
      canvas.remove();
      setError('Tu navegador no pudo iniciar WebGL, así que esta pieza 3D no se puede mostrar aquí.');
      return undefined;
    }
    motor.current = m;
    canvas.__agave3d = m; // para pruebas y depuración
    m.alInvalidar = () => { estado.current.sucio = true; };
    const perdido = (ev) => { ev.preventDefault(); setError('Se perdió el contexto 3D. Recarga la página para verlo de nuevo.'); };
    m.canvas.addEventListener('webglcontextlost', perdido);

    const ajustar = () => {
      const r = caja.current.getBoundingClientRect();
      if (r.width < 2 || r.height < 2 || estado.current.grabando) return;
      m.tamano(r.width, r.height);
      estado.current.sucio = true;
    };
    ajustar();
    const ro = new ResizeObserver(ajustar);
    ro.observe(caja.current);
    const io = new IntersectionObserver(([e]) => { estado.current.visible = e.isIntersecting; if (e.isIntersecting) estado.current.sucio = true; });
    io.observe(caja.current);

    const mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    const alCambiarMq = () => setReducido(!!mq?.matches);
    alCambiarMq();
    mq?.addEventListener?.('change', alCambiarMq);

    let controles = null;
    let raf = 0;
    const cuadro = (ahora) => {
      raf = requestAnimationFrame(cuadro);
      const s = estado.current, p = props.current;
      const dt = Math.min(0.1, s.ultimo ? (ahora - s.ultimo) / 1000 : 0);
      s.ultimo = ahora;
      if (p.camaraLibre && !controles) {
        controles = new OrbitControls(m.camera, m.canvas);
        controles.enableZoom = false; controles.enablePan = false; controles.enableDamping = true;
        controles.addEventListener('change', () => { s.sucio = true; });
        m.orbita = true;
      } else if (!p.camaraLibre && controles) {
        controles.dispose(); controles = null; m.orbita = false; s.sucio = true;
      }
      if (controles) controles.update();
      if (!s.visible && !s.grabando) return;
      const pieza = m.pieza;
      const fijo = !s.grabando && (p.tiempo != null || p.pausado || (p.reducido && !p.animarIgual));
      if (fijo) {
        if (p.tiempo != null) s.t = p.tiempo;
        else if (p.reducido && !p.animarIgual && !p.pausado) s.t = pieza?.poster ?? 2;
        if (!s.sucio) return;
      } else {
        s.t += dt * p.velocidad;
      }
      s.sucio = false;
      m.render(s.t, fijo ? 0 : dt, { vaiven: !controles });
    };
    raf = requestAnimationFrame(cuadro);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      mq?.removeEventListener?.('change', alCambiarMq);
      m.canvas.removeEventListener('webglcontextlost', perdido);
      if (controles) controles.dispose();
      m.liberar();
      canvas.remove();
      motor.current = null;
    };
    // El fondo y el bloom iniciales se aplican abajo; aquí solo se crea el motor.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Cambiar de pieza sin recrear el renderer.
  useEffect(() => {
    const m = motor.current;
    if (!m || !pieza) return;
    const inst = m.ponerPieza(pieza);
    estado.current.t = 0;
    estado.current.sucio = true;
    setAcciones(inst.acciones || []);
    m.ponerBloom(bloom ?? inst.bloom ?? 0.6);
  }, [pieza, error]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { const m = motor.current; if (m) { m.ponerFondo(fondo); estado.current.sucio = true; } }, [fondo]);
  useEffect(() => { const m = motor.current; if (m) { m.ponerBloom(bloom ?? m.pieza?.bloom ?? 0.6); estado.current.sucio = true; } }, [bloom]);
  useEffect(() => { estado.current.sucio = true; }, [tiempo, pausado, reducido, animarIgual]);

  const accion = (id) => {
    const m = motor.current;
    if (!m?.pieza?.accion) return;
    m.pieza.accion(id, estado.current.t);
    if (props.current.reducido && !props.current.animarIgual) setAnimarIgual(true);
  };

  const descargarPNG = () => {
    const m = motor.current;
    if (!m) return;
    const [w, h] = medidasExport(aspecto, 2160);
    m.conTamano(w, h, () => {
      m.render(estado.current.t, 0, { vaiven: false });
      m.canvas.toBlob((b) => b && bajar(b, `${nombre}.png`), 'image/png');
    });
    estado.current.sucio = true;
  };

  const grabarVideo = () => {
    const m = motor.current;
    const tipo = formatoVideo();
    if (!m || !tipo || !m.canvas.captureStream) { setAviso('Este navegador no puede grabar video del canvas.'); return; }
    const dur = Math.min(20, Math.max(2, m.pieza?.duracion ?? 6));
    const [w, h] = medidasExport(aspecto, 1080);
    const antes = m.medidas;
    const s = estado.current;
    s.grabando = true;
    m.tamano(w, h, 1);
    s.t = 0;
    const flujo = m.canvas.captureStream(30);
    const rec = new MediaRecorder(flujo, { mimeType: tipo, videoBitsPerSecond: 14e6 });
    const partes = [];
    rec.ondataavailable = (e) => e.data.size && partes.push(e.data);
    rec.onstop = () => {
      flujo.getTracks().forEach((tr) => tr.stop());
      s.grabando = false;
      m.tamano(...antes);
      s.sucio = true;
      setGrabando(0);
      bajar(new Blob(partes, { type: tipo }), `${nombre}.${tipo.startsWith('video/mp4') ? 'mp4' : 'webm'}`);
    };
    rec.start();
    const inicio = performance.now();
    setGrabando(Math.ceil(dur));
    const reloj = setInterval(() => {
      const falta = dur - (performance.now() - inicio) / 1000;
      if (falta <= 0) { clearInterval(reloj); rec.stop(); } else setGrabando(Math.ceil(falta));
    }, 200);
  };

  const ratio = ASPECTOS[aspecto];
  const fijoPorSistema = reducido && !animarIgual && tFijo == null && !pausado;

  return (
    <div
      ref={caja}
      className={`ag3d ${camaraLibre ? 'ag3d-libre' : ''} ${className}`}
      style={{ aspectRatio: ratio ? String(ratio) : undefined, ...style }}
      role="img"
      aria-label={etiqueta}
    >
      {error ? <div className="ag3d-error">{error}</div> : <div ref={lienzo} className="ag3d-marco" />}
      {!error && (acciones.length > 0 || descargable || fijoPorSistema) && (
        <div className="ag3d-barra">
          {acciones.map((a) => <button key={a.id} type="button" className="ag3d-accion" onClick={() => accion(a.id)}>{a.etiqueta}</button>)}
          {fijoPorSistema && <button type="button" className="ag3d-boton" onClick={() => setAnimarIgual(true)}>▶ Animar</button>}
          <span className="ag3d-espacio" />
          {descargable && <button type="button" className="ag3d-boton" onClick={descargarPNG} disabled={!!grabando}>PNG</button>}
          {descargable && <button type="button" className="ag3d-boton" onClick={grabarVideo} disabled={!!grabando}>{grabando ? `● Grabando ${grabando} s` : 'Video'}</button>}
        </div>
      )}
      {aviso && <div className="ag3d-aviso" role="status" onClick={() => setAviso('')}>{aviso}</div>}
    </div>
  );
}
