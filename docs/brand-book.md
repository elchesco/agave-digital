# Agave Digital — AWS User Group Jalisco

Agave Digital es la identidad visual de AWS User Group Jalisco, y funciona como un programa de tele: **una base fija y una edición distinta en cada meetup**.

- **La base** es lo que nunca cambia: los hexágonos concéntricos del logo en cuatro tintas (naranja, rosa, jacaranda, agave), la letra cinética Monoton para la fecha y el gancho, la barra de cuatro colores y el logo. Con eso cualquier pieza se reconoce como del UG aunque se vea totalmente distinta.
- **Las ediciones** son la ropa de cada evento: lucha libre, sonidero, Messenger, reproductor MP3, vaporwave con la Minerva, historieta, rótulo de taquería, Día de Muertos. Cada una toma una gráfica popular mexicana o de una época y la cuenta con nuestros datos.

Sirve para todo lo que publicamos: anuncios, recordatorios, reels, historias, recaps, presentaciones y convocatorias. El proceso completo de cada meetup vive en el playbook; este sistema dice cómo se ve.

## Base y ediciones

Todas las ediciones reciben el mismo objeto `evento` (nombre, gancho, día, mes, fecha, hora, lugar, título, speakers, extras, CTA y agenda), así que un mismo meetup se puede ver en cualquier edición cambiando solo el componente. `window.AgaveDigital.EVENTO` es el ejemplo.

| Edición | Componente | Va bien para |
|---|---|---|
| Cinética (la base) | `CartelCinetico` | Cualquier anuncio; la opción por defecto |
| Lucha libre | `CartelLucha` + `Mascara` | Dos speakers: "función estelar" contra un rival (los bugs, el legacy) |
| Sonidero | `CartelSonidero` | El día del evento, con mucho ruido en el feed |
| Messenger | `VentanaMessenger` | Recordatorios y "¿y si vienes?" |
| Reproductor | `Reproductor` | La agenda, como playlist |
| Vaporwave | `CartelVapor` | Charlas de nube y arquitectura, con la Minerva |
| Historieta | `Historieta` | Anunciar un workshop como aventura en capítulos |
| Rótulo | `Rotulo` | Eventos con comida; la agenda como menú |
| Día de Muertos | `Calavera`, `PapelPicado`, `CartaLoteria`, `Cempasuchil`, `Sello` | Octubre y noviembre |

Reglas:

- **Una edición por meetup** y nunca la misma que el meetup anterior. Todas las piezas de ese meetup (anuncio, recordatorio, reel, historia, recap) usan su edición.
- **Siempre va la base**: la barra de cuatro colores abajo (los `Lienzo` de las ediciones ya la traen), el logo y al menos un elemento cinético (hexágonos, Monoton o la barra).
- Las ediciones tienen sus tintas y letras propias y no cambian con el tema; la base sí respeta Noche y Día.
- Ediciones por construir cuando toque: Escritorio 95, página Geocities, VHS, CD quemado del tianguis, Y2K cromado, insignia hipster, flat con sombra larga y story con stickers (ya están bocetadas).

## Voz

- Español cercano, de Guadalajara ("cáele", "te late", "nos vemos"), con los términos técnicos en inglés (workshop, SDK, speakers).
- Frases cortas. El dato primero: qué, cuándo, dónde.
- Emojis en los textos de redes, nunca dentro de los diseños.
- No prometemos lo que no está confirmado (premios, Kahoot, lugares disponibles).

## Color

La base usa el tema **Noche**: fondo `noche`, texto `ink`, morado `jacaranda`, acento `naranja` (AWS y cempasúchil) y segundo acento `rosa` (rosa mexicano).

- **Una zona naranja y una zona rosa por pieza**, de tamaños distintos: el naranja manda (título clave, botón, flores), el rosa marca (glitch, sello, mejillas de calavera, papel picado). Texto sobre naranja va en `on-naranja`; sobre rosa, `on-rosa`.
- `agave` es el neón: ojos de calavera, agua de la Minerva, bordes de paneles HUD. Brilla con `glow-agave`; el rosa con `glow-rosa`. Un solo elemento con glow por pieza.
- `jacaranda` para lo que es de marca (hexágonos, el agave circuito, la Minerva); `cantera` es el hueso de las calaveras y el papel de polaroids y cartas.
- `rec` solo existe para el punto rojo del visor de cámara.
- Fotos: siempre con una capa `noche` encima (degradado hacia abajo) para que el texto se lea.

## Tipografía

Montserrat (Google Fonts, 500 · 700 · 800) para todo. Permanent Marker (Google Fonts) solo para notas escritas a mano: pies de polaroid, sellos y el "¡Gracias!" de los recaps. Monoton (Google Fonts) es la letra cinética de la base: solo el gancho, la fecha y números grandes. Cada edición trae su letra (Anton, Bungee, Rye, Alfa Slab One, Kaushan Script, Bangers, VT323, Lobster) y no se usa fuera de ella. Share Tech Mono (Google Fonts) para los datos de máquina: horas y lugares en boletos, el visor, encabezados de paneles HUD y coordenadas.

| Estilo | Uso |
|---|---|
| `display` 120 px / 800 | La frase gancho, una por pieza |
| `title` 72 px / 800 | Título del evento |
| `subtitle` 44 px / 700 | Segundo nivel, con marcatextos en la palabra clave |
| `kicker` 28 px / 800, espaciado 0.28em | Etiqueta en mayúsculas, naranja |
| `body` 32 px / 500 | Datos |
| `caption` 22 px / 500 | Roles, pies |
| `marker` 58 px | Notas a mano |
| `hud` 22 px / mono, espaciado 0.12em | Datos de máquina, en mayúsculas |

Tamaños pensados para piezas de 1080 px de ancho; en 1920×1080 se usan igual.

## Motivos

Uno o dos por pieza, nunca todos (grupo de assets **Motivos**; también existen como componentes):

- **Calavera circuito**: calavera de azúcar con ojos hexagonales del logo llenos de cempasúchil, el agave circuito en la frente, mejillas de talavera rosa y la boca como chip. Es nuestro ícono todo el año, no solo en noviembre.
- **Minerva circuito**: la Minerva en alambre jacaranda con nodos naranja, escudo hexagonal, lanza y la fuente de la glorieta en agave. Para portadas, cierres y todo lo que diga "Guadalajara".
- **Agave circuito**: las hojas del agave como pistas de circuito con nodos naranja en las puntas.
- **Cempasúchil**: la flor en tres anillos de pétalos con centro rosa; en fila es la senda que lleva a la ofrenda.
- **Hexágono**: el contorno del logo UG. Marco de fotos y patrón de fondo a baja opacidad.
- **Papel picado**: banderitas con calaveras, hexágonos o letras recortadas.
- **Talavera pixel**: el azulejo convertido en un grid de pixeles. Para fondos de tarjetas y patrones.
- **Foto base**: la Minerva entre agaves (grupo **Fotos**), siempre oscurecida.

En octubre y noviembre la intensidad sube: papel picado, senda de cempasúchil y calaveras en todas las piezas. El resto del año, una calavera o una flor como detalle.

## Formatos

| Pieza | Tamaño | Notas |
|---|---|---|
| Carrusel y post de Instagram | 1080×1350 | Logo UG arriba a la izquierda, logos de sponsors abajo |
| Reel e historia | 1080×1920 | Nada importante en los 150 px de arriba ni en los 340 px de abajo |
| LinkedIn y Meetup | 1920×1080 | Texto a la izquierda, fotos o tarjeta a la derecha |
| Presentación | 16:9 | Plantilla oficial de AWS User Groups LATAM + estos colores |

## Reglas de variación

- **Fijo en todas las piezas**: logo UG, paleta, tipografía, el naranja como acento principal y el rosa como segundo acento.
- **Cambia en cada meetup**: la edición (ver Base y ediciones). Dentro de un meetup cambian la composición y, en video, las transiciones y la música; ningún video repite el estilo del anterior.
- Los logos de sponsors van solo en las piezas del evento que patrocinan.
- Las fotos de personas se recortan para que no salgan menores ni quien pidió no aparecer.

## Componentes

Grupos en `window.AgaveDigital`:

- **Base**: `Hexacinetico` (los hexágonos concéntricos), `TituloCinetico` (Monoton), `FirmaUG` (barra de cuatro tintas + logo) y `CartelCinetico` (el cartel base).
- **Ediciones**: `CartelLucha`, `Mascara`, `CartelSonidero`, `VentanaMessenger`, `Reproductor`, `CartelVapor`, `Historieta`, `Rotulo`. Todas son carteles 1080×1350 dibujados a 540×675; `escala` los agranda o achica.
- **Muertos y lotería**: `Calavera`, `Cempasuchil`, `PapelPicado`, `CartaLoteria`, `Sello`.
- **Cyber**: `Minerva`, `TituloGlitch`, `PanelHUD`, `Visor`.
- **Piezas**: `Button`, `Highlight`, `Kicker`, `Polaroid`, `SpeakerCard`, `Boleto`, `AgendaLinea`, `Contador`, `Traza`, para armar piezas fuera de los carteles (slides, el playbook, la web).

