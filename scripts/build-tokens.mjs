// Convierte src/tokens.json en variables CSS (src/tokens.css): tema Noche por defecto y tema Día con data-theme="light".
import { readFileSync, writeFileSync } from 'node:fs';
const t = JSON.parse(readFileSync(new URL('../src/tokens.json', import.meta.url)));
const [first, ...rest] = t.color.themes.map((x) => x.id);
const colors = (id) => t.color.tokens.map((c) => `  --${c.name}: ${typeof c.value === 'string' ? c.value : c.value[id]};`).join('\n');
const flat = (fam) => t[fam].tokens.map((c) => `  --${c.name}: ${c.value};`).join('\n');
const fonts = Object.entries(t.type.families).map(([k, v]) => `  --font-${k}: ${v};`).join('\n');
const styles = t.type.groups.flatMap((g) => g.styles.map((s) => `.t-${s.name} { font-family: var(--font-${g.family}); font-size: ${s.fontSize}; line-height: ${s.lineHeight}; font-weight: ${s.fontWeight}${s.letterSpacing ? `; letter-spacing: ${s.letterSpacing}` : ''}; }`)).join('\n');
const css = `/* Generado por scripts/build-tokens.mjs desde tokens.json. No lo edites a mano. */
:root, [data-theme="${first}"] {
${colors(first)}
${flat('shadow')}
}
${rest.map((id) => `[data-theme="${id}"] {\n${colors(id)}\n}`).join('\n')}
:root {
${flat('spacing')}
${flat('radius')}
${fonts}
}
${styles}
`;
writeFileSync(new URL('../src/tokens.css', import.meta.url), css);
console.log('tokens.css listo');
