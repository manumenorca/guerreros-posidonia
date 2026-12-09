# Los Guerreros del Mediterráneo

Web estática (HTML + CSS + JS, sin instalaciones). Funciona abriendo `index.html` y en GitHub Pages.

## Añadir un vídeo
1. Copia el `.mp4` en `videos/` (nombre sin espacios, p. ej. `guerreros-02.mp4`).
2. Opcional: una portada `.jpg` con el mismo nombre.
3. En `js/contenido.js`, añade un bloque al **principio** de `VIDEOS` (el primero es el que abre el botón "Ver el último vídeo").

Truco para sacar la portada: `ffmpeg -ss 5 -i videos/guerreros-02.mp4 -frames:v 1 videos/guerreros-02.jpg`

## Añadir un personaje
Foto en `img/` y un bloque en `PERSONAJES` dentro de `js/contenido.js`. El `id` es el que se usa en el campo `personajes` de cada vídeo.

## Dominio propio (más adelante)
Crear un archivo `CNAME` con el dominio (p. ej. `guerrerosdelaposidonia.org`) y configurar el DNS según la guía de GitHub Pages.

Nota: GitHub limita cada archivo a 100 MB. Si los vídeos crecen mucho, conviene subirlos a YouTube/Vimeo y enlazarlos.

## Juego «¿Natural o basura?»
Está en `juego/` (se abre en `/juego/`). Pensado para móvil en vertical. Usa las fotos y nombres de `js/contenido.js`.
Para añadir objetos: en `juego/juego.js`, añade su dibujo a `SVG` y un bloque a `OBJETOS` (nombre, tipo `natural` o `basura` y un dato corto). Cada partida saca 5 naturales y 5 basuras al azar.
