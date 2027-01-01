# VentanaMessenger

Edición Messenger, en caricatura: la conversación con el UG en una ventana de chat de los 2000s que tiembla por el zumbido, sobre un escritorio con campo de agaves. El robot DJ es la foto del UG, el pulpo taquero es la tuya, y abajo cada speaker "acaba de iniciar sesión".

- Por defecto arma los mensajes desde `evento` (gancho, extras, título y CTA). `pregunta` cambia lo que "tú dices".
- `mensajes` reemplaza toda la conversación: `{de, txt}`, `{zumbido: true}` o `{de, grande, txt}`, donde `grande` sale en letra enorme. La letra se achica sola para que quepa; con más de 6 mensajes ya cuesta leerla.
- Ideal para recordatorios.
- El fondo sale de `python3 scripts/personajes/pantallas.py`.
