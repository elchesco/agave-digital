# Historieta

Edición historieta, en caricatura: una página de cómic con tres viñetas. Cae un servidor y se vuelve monstruo de cables, la heroína agave responde y el golpe trae el gancho como onomatopeya. Abajo, cada charla es un capítulo.

- Recibe `evento`; usa los dos primeros speakers. Con uno, el recuadro ocupa todo el ancho; sin speakers, lleva el `titulo` del evento.
- `serie` cambia el nombre de la historieta y `dialogo` lo que dice la heroína (se lee mejor con menos de 60 letras).
- El número de la historieta es el día del evento.
- Va bien para anunciar un workshop como aventura en capítulos.
- El arte sale de `scripts/personajes/`; se regenera con `npm run personajes -- heroina` (o `retrato`, `servidor`) y `python3 scripts/personajes/historieta.py`.
