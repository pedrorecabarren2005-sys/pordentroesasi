# Cómo se hace un video de @pordentroesasi

Canal en español latino (Chile) que explica cómo funcionan las cosas por dentro. Videos verticales 1080x1920, 45 a 60 segundos, animación 2D original.

## Pasos
1. **Preparar:** `bash motor/instalar.sh`
2. **Tema:** toma el primero sin marcar de `temas.md`. Crea `videos/NNN-nombre/`.
3. **Guion** (`guion.json`: titulo, frases, sonidos, texto_instagram, texto_tiktok). Verifica cada cifra en fuentes confiables y anótalas en `fuentes.md`. Si un dato no se puede verificar, no va.
   - 8 o 9 frases, 900 caracteres en total como máximo. Una escena por frase.
   - Frase 1: gancho con una pregunta. Luego la explicación paso a paso, una cifra sorprendente, un consejo de seguridad si corresponde, y cierre con una pregunta para comentar.
   - Números escritos con palabras. Frases cortas, tono cercano, sin tecnicismos sin explicar.
4. **Voz:** ElevenLabs, voz `htFfPSZGJwjBv1CL0aMD` (Antonio - Confident, Gentle and Clear), modelo `eleven_v4`, **una sola toma** (generations_count 1). Texto: las frases separadas por una línea en blanco. Gasta unos 460 créditos; no repetir sin necesidad. Descargar el MP3 como `voz.mp3`.
5. **Tiempos:** `python3 motor/tiempos.py videos/NNN-nombre`. Revisa que la transcripción calce con el guion.
6. **Escenas** (`escenas.js`): define `SC` (una función `t=>{}` por frase), `KW` (palabras destacadas) y `SIN_SUB`. Usa `videos/001-excavadora/escenas.js` como modelo y las herramientas de `motor/base.js` (tag, arrow, pipe, leader, rr, ci, P, fs, grad, fondos BG.*, `at(frase,'palabra')` para sincronizar).
7. **Revisar:** `python3 motor/render.py videos/NNN-nombre cuadros 1 5 10 ...` con al menos dos momentos por escena. Mirar la hoja y corregir textos cortados, cosas encimadas o errores técnicos.
8. **Sonido y video:** `python3 motor/sonidos.py ...` y luego `python3 motor/render.py ...`
9. **Subir:** commit y push a `main`. Enlace público: `https://raw.githubusercontent.com/pedrorecabarren2005-sys/pordentroesasi/main/videos/NNN-nombre/video.mp4`. El video debe pesar menos de 95 MB.
10. **Metricool:** crear la publicación como **borrador** (`draft: true`), Instagram REEL con `isAiGenerated: true` y TikTok con `isAigc: true`. **No publicar sin el visto bueno de Pedro.**
11. Marcar el tema en `temas.md` y avisar a Pedro con el video, el texto, las fuentes y la fecha propuesta.

## Estilo
- Subtítulos arriba (y≈330). Nada importante bajo y=1620 ni pegado al borde derecho: ahí van los botones de la app.
- Colores: rojo = presión o peligro, azul = retorno o frío, amarillo = dato clave, verde = correcto.
- Contornos oscuros, etiquetas con `tag`, @pordentroesasi en la última escena.
- Todo original: sin marcas, logos ni personajes conocidos, y sin copiar otros videos.
- En temas de electricidad o maquinaria: nunca enseñar a saltarse una protección ni a trabajar con tensión o presión.

## Portadas
Hacer una portada por video en `marca/marca.js` (título grande de 2 a 4 palabras, un dibujo, etiqueta roja) y generarla con `python3 marca/hacer.py`. En Metricool va como `videoThumbnailUrl`; TikTok personal la ignora.
- Gancho: los primeros 2 segundos deciden. Partir con algo raro o sorprendente y con texto grande y movimiento desde el cuadro 0. No repetir el mismo inicio entre videos.
- Los temas que interesan se explican a fondo: primero el porqué (con un ejemplo cotidiano), después cada pieza. Puede durar más de un minuto.
