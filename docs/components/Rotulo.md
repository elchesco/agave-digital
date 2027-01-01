# Rotulo

Edición rótulo de taquería, en caricatura: un pulpo taquero atiende el puesto con ocho brazos, el gancho va en el letrero y las charlas son el menú del día, a $0.

- Recibe `evento`. Cada speaker es un platillo: el tema en grande, y abajo el formato y su nombre. Los `extras` salen como cortesía.
- `menu` reemplaza los platillos por una lista libre de hasta 5 renglones.
- Sin speakers, el platillo es el `titulo` del evento.
- Va bien en eventos con comida.
- El arte sale de `scripts/personajes/`; se regenera con `npm run personajes -- pulpo` y `python3 scripts/personajes/rotulo.py`.
