# Meme Sound · página web

Página de presentación y descarga de **Meme Sound**, botonera de sonidos para Android: importa un video o audio, recórtalo y tócalo cuando quieras.

**Web:** https://jansendev.github.io/meme-sound-web/

## Contenido

- `index.html`, `estilos.css`: la página (sin dependencias externas, modo claro y oscuro).
- `app.js`: muestra la versión, el tamaño y la fecha del último release, y el tamaño del paquete de sonidos (API pública de GitHub).
- `img/`: icono, capturas reales de la app con el paquete de sonidos de prueba e imagen para compartir en redes.

## Descargas

Se publican en los [releases](https://github.com/JansenDev/meme-sound-web/releases) de este repositorio, siempre con los mismos nombres:

- `MemeSound.apk`: la app para Android.
- `MemeSound-sonidos.zip`: paquete de sonidos de prueba (una copia de Meme Sound que se importa desde Ajustes → Importar copia).

Los botones apuntan a `releases/latest/download/<archivo>`, así que siempre descargan lo último.

Los releases llegan solos: cada vez que el repositorio de la app recibe cambios en `main`, su pipeline compila el APK, crea la versión y copia aquí los dos archivos.
