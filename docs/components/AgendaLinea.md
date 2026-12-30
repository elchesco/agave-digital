# AgendaLinea

La agenda dibujada como una línea de Mi Macro o del Tren Ligero: cada actividad es una estación sobre una línea jacaranda.

- `paradas`: lista de `{hora, titulo, detalle, tipo}`. `tipo: "break"` dibuja un transbordo en `agave` (pizza, networking); `tipo: "fin"` dibuja la terminal cuadrada.
- `actual` marca la estación en curso en naranja con "Estás aquí" y atenúa las anteriores. Úsalo en la pantalla del evento y en historias en vivo; quítalo en el anuncio.
- `linea` es el texto del hexágono (por defecto UG).
