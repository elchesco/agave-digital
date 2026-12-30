import React from 'react';

// La portada del sistema: cuatro bandas (la barra de cuatro tintas parada) con los hexágonos concéntricos del logo recortados.
const hex = (cx, cy, r) => Array.from({ length: 6 }, (_, i) => {
  const a = (Math.PI / 3) * i - Math.PI / 2;
  return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
}).join(' ');

export function Portada() {
  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 960, aspectRatio: '3 / 1', containerType: 'inline-size', overflow: 'hidden', background: 'var(--noche)', borderRadius: 16, margin: '8px 0 32px' }}>
      <svg viewBox="0 0 960 320" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} aria-hidden="true">
        <defs><clipPath id="portada-bandas"><rect x="480" y="0" width="480" height="320" /></clipPath></defs>
        <rect x="480" width="136" height="320" fill="var(--naranja)" />
        <rect x="616" width="104" height="320" fill="var(--rosa)" />
        <rect x="720" width="144" height="320" fill="var(--jacaranda)" />
        <rect x="864" width="96" height="320" fill="var(--agave)" />
        <g clipPath="url(#portada-bandas)">
          {Array.from({ length: 13 }, (_, k) => <polygon key={k} points={hex(720, 160, 36 + 24 * k)} fill="none" stroke="var(--noche)" strokeWidth="8" />)}
        </g>
      </svg>
      <div style={{ position: 'absolute', left: '4.2%', top: 0, bottom: 0, maxWidth: '46%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(26px, 10.4cqw, 100px)', lineHeight: 0.95, letterSpacing: '-0.03em', color: 'var(--ink)', margin: 0 }}>Agave<br />Digital</p>
        <p style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 'clamp(11px, 1.5cqw, 14px)', lineHeight: 1.35, color: 'var(--ink-muted)', margin: '1.6cqw 0 0' }}>Una base cinética y una edición distinta por meetup.</p>
      </div>
    </div>
  );
}

export function Swatch({ name, value, usage }) {
  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', padding: '14px 0', borderBottom: '1px solid var(--hairline)' }}>
      <div style={{ display: 'flex', flex: 'none', borderRadius: 10, overflow: 'hidden', border: '1px solid var(--hairline)' }}>
        <div title={`Noche ${value.dark ?? value}`} style={{ width: 64, height: 64, background: value.dark ?? value }} />
        <div title={`Día ${value.light ?? value}`} style={{ width: 64, height: 64, background: value.light ?? value }} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontWeight: 800, fontSize: 16, color: 'var(--ink)' }}><code>--{name}</code></div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--ink-muted)', margin: '2px 0 6px' }}>Noche {value.dark ?? value} · Día {value.light ?? value}</div>
        <div style={{ fontSize: 14, lineHeight: 1.45, color: 'var(--ink)' }}>{usage}</div>
      </div>
    </div>
  );
}
