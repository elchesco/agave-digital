# CartelLucha

Edición lucha libre en caricatura retrofuturista: uno o dos speakers enmascarados contra un robot bicho gigante, en una arena de la Guadalajara del futuro.

- Recibe `evento`; usa los dos primeros `speakers` (nombre, `alias` de luchador y tema). Con un solo speaker, queda mano a mano contra el robot.
- Cada speaker puede traer su luchador: `luchador: { tono, motivo, cuerpo, piel, trenza }`. `cuerpo` es fuerte, agil o robusto; `piel` es clara, media, morena u oscura. Que cada persona escoja cómo se ve, y repítelo cuando vuelva.
- `rival` (por defecto LOS BUGS), `lema` (A 2 DE 3 CAÍDAS SIN LÍMITE DE DEPLOYS) y `funcion` (FUNCIÓN ESTELAR) son los chistes de cada edición; cámbialos por el tema del meetup (EL LEGACY, LA FACTURA DE AWS, LOS PERMISOS DE IAM).
- Los textos se achican solos para caber en su renglón. Un nombre de más de 24 letras ya se lee chico en el celular: usa nombre y un apellido.
- El alias de cada speaker se acuerda con esa persona antes de publicar.
- Para publicarlo: `npm run exportar -- CartelLucha cartel.png datos.json` saca el PNG de 1080×1350.
