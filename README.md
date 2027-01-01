# Agave Digital

**El sistema de diseño de AWS User Group Jalisco, en Storybook.**

👉 **Guía en vivo: https://elchesco.github.io/agave-digital/**

Agave Digital funciona como un programa de tele: **una base fija y una edición distinta en cada meetup**.

- **La base** nunca cambia: los hexágonos concéntricos del logo en cuatro tintas (naranja, rosa, jacaranda, agave), la letra cinética Monoton, la barra de cuatro colores y el logo.
- **Las ediciones** son la ropa de cada evento: lucha libre, sonidero, Messenger, reproductor MP3, vaporwave con la Minerva, historieta, rótulo de taquería y Día de Muertos.

Todas las ediciones reciben el mismo objeto `evento`, así que el mismo meetup se ve en cualquier edición cambiando solo el componente.

## Qué hay en la guía

| Sección | Contenido |
|---|---|
| Bienvenida | El brand book: base y ediciones, reglas, voz, formatos |
| Fundamentos | Colores (temas Noche y Día), tipografía, espaciado, radios, sombras, motivos y logos |
| Base | `Hexacinetico`, `TituloCinetico`, `FirmaUG`, `CartelCinetico` |
| Ediciones | `CartelLucha`, `Mascara`, `CartelSonidero`, `VentanaMessenger`, `Reproductor`, `CartelVapor`, `Historieta`, `Rotulo` |
| Muertos y lotería | `Calavera`, `Cempasuchil`, `PapelPicado`, `CartaLoteria`, `Sello` |
| Cyber | `Minerva`, `TituloGlitch`, `PanelHUD`, `Visor` |
| Piezas | `Button`, `Highlight`, `Kicker`, `Polaroid`, `SpeakerCard`, `Boleto`, `AgendaLinea`, `Contador`, `Traza` |
| 3D | Base: `Insignia3D`, `HexCinetico3D`, `TunelHex3D`, `Texto3D`. Edición Posada: `Pinata3D`, `Guirnalda3D`, `PapelPicado3D`, `Nochebuena3D`. Composiciones: `FechaTunel3D`, `Posada3D` |

Cada componente tiene controles para probar sus props en vivo y el botón de tema (Noche / Día) en la barra de arriba. Las piezas 3D se pueden bajar como PNG o video desde su propia escena.

## Correrlo local

```bash
npm install
npm run storybook        # http://localhost:6006
npm run build-storybook  # sitio estático en storybook-static/

# con el Storybook corriendo: PNG de 1080×1350 listo para publicar
npm run exportar -- CartelSonidero cartel.png datos.json

# con el Storybook corriendo: busca textos cortados, tapados o fuera del cartel
npm run revisar
```

## Estructura

```
src/
  agave-digital.js     # los componentes (React)
  agave-digital.css    # sus estilos
  tokens.json          # colores, tipografía, espaciado, radios, sombras
  tokens.css           # generado desde tokens.json (npm run tokens)
  index.d.ts           # tipos de cada componente
  3d/                  # piezas 3D con three.js: motor, piezas, fuentes (OFL) y componentes React
stories/               # páginas de Storybook (MDX) e historias de cada componente
docs/                  # brand book y guía de uso de cada componente en Markdown
public/assets/         # logos, motivos SVG y foto base
scripts/               # build-tokens.mjs, gen-stories.py, exportar.mjs y personajes/ (arte de las ediciones en caricatura)
```

## Usar los componentes

```jsx
import { CartelLucha } from './src/index.js';

<CartelLucha
  escala={2}                // 1080×1350, listo para exportar
  rival="EL LEGACY"
  evento={{ gancho: '¡Es hoy!', dia: '12', mes: 'DIC', fecha: 'Sáb 12 dic', hora: '6:00 PM', lugar: 'SoftServe · Piso 21' }}
/>
```

## Usar las piezas 3D

El 3D se importa aparte para no cargar three.js donde no se usa:

```jsx
import { Pinata3D, FechaTunel3D } from './src/3d/index.js';

<Pinata3D logo="assets/logos/ug-jalisco.png" aspecto="4/5" descargable />
<FechaTunel3D fecha="12 DIC" aspecto="9/16" descargable />
```

Con `descargable` la escena muestra los botones **PNG** (lado corto de 2160 px) y **Video** (un ciclo a 1080 px). La página *3D → Introducción* explica las reglas, `componer` para armar escenas y cómo crear piezas nuevas.

Las fuentes de `src/3d/fuentes/` (Monoton, Montserrat y Lobster) se distribuyen bajo la SIL Open Font License; sus licencias van junto a cada archivo.

## Publicación

Cada push a `main` construye Storybook y lo publica en GitHub Pages con el workflow `.github/workflows/storybook.yml`.

---

Los logos de AWS User Group Jalisco y de AWS pertenecen a sus dueños y se usan según las guías del programa de AWS User Groups.
