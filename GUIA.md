# PRUEBA EN CURSO (30 dic 23:50 al 2 ene): NO crear ni programar videos para Instagram
Pedro mandó subir TODO a Instagram de una vez (19 videos la noche del 30) para comparar a los 3 días y hacer más de lo que pegue. Hasta esa comparación (2 ene en la noche) no hacer videos nuevos. TikTok sigue con lo ya programado. La historia 051 "Se vende" la termina la conversación principal: no tocarla.
Formato nuevo a estudiar (reel Dhk9vzys0QT, ven.miraesto, 30 dic: 103 mil me gusta y 5.111 comentarios en el día): serie con contador. "Prometí bajar la luna y no baja": cada me gusta la baja 1 m, comentario 5, compartido 10, seguidor 100, y el comentario con más votos decide con qué tira mañana.

# ALTO: chistosos en pausa (30 dic 14:26, orden de prioridad máxima)
Pedro encontró FOMES horquilla, amigo y burrodózer: "más que nada la idea". Hasta que él elija una idea nueva:
- NO crear ni programar chistosos (ni juegos de palabras animal+máquina, ni monos parados conversando). No usar 049 ni 050 ni volver a programar 036, 037, 041, 042, 044, 048.
- Si faltan videos en un día, hacer solo explicativos cortos de mecánica (son los más guardados: escáner, check, ruidos), o dejar el hueco.
- Un chistoso nuevo tiene que dar risa sin sonido: una situación que todos conocen, llevada al extremo, con algo físico que empeora y un remate que no se ve venir.

# Cómo se hace un video de @pordentroesasi

Canal en español latino (Chile) que explica cómo funcionan las cosas por dentro. Videos verticales 1080x1920, 30 a 45 segundos (cuento hasta 55), animación 2D o 3D original.

## Receta "de película" en Blender (31 dic, SALCHICAMIÓN, videos/052-salchicamion). USAR DESDE AHORA PARA LO 3D
Viene de los reels que mandó Pedro (cambio de marcha F1 DhnCCpHz1Sj y las seis capas DhdoOXjlHgw):
- `motor/blender/real.py`: `sol(alto,giro)` cielo físico con nubes, `asfalto()` con grietas y charcos, `muro`, `teja`, `madera`, `tierra`, `cerros`. Bajar el sol (36 -> 9 grados) a medida que la historia se pone épica.
- Humo y fuego suaves con `nube`/`llama` (film.py). transparent_max_bounces 90: con pocos sale negro con bordes de pétalo.
- Barrido de movimiento: `dibuja` mide un pelo antes y uno después. Con mucho temblor de cámara se borra la cara.
- 12 dibujos por segundo y después `motor/ayuda/suaviza.py` (RIFE) a 48: queda fluido. Tamaño múltiplo de 32 o sale rayado.
- Unos 27 s por cuadro: 40 s de video son 4 horas. 7 muestras con el limpiador de ruido normal (el rápido empasta).
- Voz: Antonio parte tranquilo contando y Loko Pepe entra gritando cuando se descontrola. Parte normal y se exagera DESPUÉS. Pocas palabras. No usar loudnorm en estos: aplana la subida.
- Siguiente idea esperando el sí de Pedro: videos/053-arma-excavadora.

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
- Los temas que interesan se explican a fondo: primero el porqué (con un ejemplo cotidiano), después cada pieza.

## Qué funciona (vidIQ, 28 dic 2026, Reels y TikTok en español)
Referentes: @beltrix.ai (lavadora 5,9M; frenos 4,6M), @construyelowey (lubricación 6,1M), @aprende.ingenieria (llave dinamométrica 3,6M). Se estudian, no se copian: guion, dibujos y ejemplos propios.
- Tema: algo que la persona tiene y le puede fallar (chilla, zumba, gotea, se prende una luz).
- Gancho: una versión absurda y simple ("Si aprietas una rueda con dos tablas, ya tienes un freno").
- Estructura: armar la máquina pieza por pieza. Cada pieza resuelve el problema que dejó la anterior ("Pero… entonces le pones…"), y al final se nombra.
- Comparaciones de la casa (jeringas, sartén, sacapuntas).
- Cierre útil: qué significa la falla y qué hacer. Final compartible ("mándaselo a…").
- Duración vista: 65 a 175 s. Música de fondo suave en casi todos (a los nuestros les falta).
- Portada con la pregunta de la falla ("¿Tus frenos chillan?").
Límite: la búsqueda solo muestra los que despegaron, no los que fracasaron.

## Motor 3D (motor/tres.js)
Three.js dentro de Chrome: luz en escalones, sombras duras de color y contorno de tinta por profundidad, normales e identidad de cada objeto.
- Si la carpeta del video tiene `escena3d.js` (window.Escena devuelve E con E.draw(t,k)), render.py carga el 3D solo. `escenas.js` dibuja E3.draw(t,K3) y encima pone subtítulos y etiquetas en 2D.
- `window.SIN_CORTE=1` quita la cortinilla: en 3D la cámara no se corta, se mueve.
- Corte de piezas: `clippingPlanes` en el material y tapa amarilla en la cara cortada.
- Mallas finas (alambres, aire): `userData.sinTinta=1`, para que la tinta no las ensucie.
- Música: `"musica": 0.35` en guion.json. Es una base propia, sin derechos de terceros.
- Tarda: 16 s de video, unos 4 min. Un video de 90 s son unos 25 min: hacerlo por partes, porque cada orden tiene un máximo de 10 min.
- Ambiente siempre: taller, mesa, herramientas. Nada de fondos vacíos.

## Línea del canal (Pedro, 28 dic 2026)
Preguntas del dueño del auto: por qué hace esto, por qué se encendió el check, por qué sale aire caliente. La pieza se explica como respuesta a esa pregunta, no como clase.
Primeras cifras en Instagram (28 dic, 22:25, pocas horas publicados): luz de aceite 875 vistas y 34 me gusta; excavadora 360 y 15; refrigerador 88 y 2; aire del auto 4 y 1, recién subido. Gana la luz de falla. Faltan días para compararlos bien.

## FORMATO PRINCIPAL: inventar la máquina desde cero (Pedro: "empecemos así, me gusta esa forma")
Referencia estudiada: la lavadora de @beltrix.ai (5,9 M). Se usa la forma, nunca su guion, dibujos ni ejemplos.
1. Versión de las cavernas: "Si haces X con dos cosas de la casa, ya tienes un Y".
2. "Pero…" y un problema gracioso que se ve (se moja, se cae, explota).
3. "Entonces…" le agregas UNA pieza. "Ese es el ___": recién ahí se dice el nombre, con etiqueta.
4. Se repite 5 a 7 veces, cada vez más parecido a la máquina real. Una comparación cotidiana por pieza.
5. La falla de verdad: qué pasa cuando se gasta o la ignoras, y qué hacer.
6. "¡Felicidades! Construiste un ___." y una pregunta para revisar el propio.
Todo sin cortes: la misma máquina se va transformando.

## Las 8 piezas para que lleguen al final (video que mandó Pedro)
Gancho, qué se llevan si se quedan, dato útil, bucle abierto ("pero eso no es lo más loco"), otro dato, otro bucle, último dato, qué hacer ahora. El bucle abierto siempre se cierra más adelante.

## Videos para que lo compartan (dos que mandó Pedro, 28 dic)
- @todoyaentendi, "6 problemas de dormirte tarde", 39 s: 441 mil me gusta y 143 mil compartidos, 1 de cada 3. A los 4 s ya dice "mándale este video a ese amigo que…". Lista numerada en pantalla, 4 a 5 s por punto, el mismo personaje cada vez peor.
- @camiloclip_, aire acondicionado, 48 s: 28,5 mil me gusta y 1.319 compartidos. Pide enviarlo recién al final. Imagen simple: naranja es calor, azul es frío.
- Regla nuestra: decir "mándaselo a…" en los primeros 6 s, con un tipo de persona que todos conocen (el que anda con el check prendido).
- Segundo formato, corto (35 a 50 s): lista numerada con un personaje. Ej.: "El que anda con el check prendido tiene estos 5 problemas".
- Para cifras: es una comparación de dos videos y de temas distintos, no una prueba.

## Personajes (corrección de Pedro: al Maykol "se le salía un brazo")
- Todo brazo sale de un hombro con polera, tiene codo y mano con dedos. Nada flotando: ni manos, ni teléfonos, ni herramientas.
- El que maneja va a la izquierda del auto. En la calle se refleja la imagen (ver D en 006).
- Antes de entregar, mirar a cada personaje de cerca en todas sus escenas.

## Lo aprendido de dos reels más que mandó Pedro (28 dic, noche)
- Comedia de celos en 3D, 25 s: consejo serio con voz de documental y después una lista de "no hagas esto" cada vez más absurda. Cortes cada 1 o 2 s solo en la parte del chiste, carteles y contadores tipo videojuego, un sonido por acción, y al final muestra el mensaje mandándose ("¡ENVIADO!").
- Tutorial de IA, 65 s: "Paso 1, 2, 3" con marcador de avance siempre a la vista, algo que cambia cada 2 o 3 s, y "lo más loco es esto" pasada la mitad. Su idea de fondo: mirar cuál rindió más y rehacerlo con otro ángulo.
- Lo que tomamos: `avance(t)` ("PIEZA 2 DE 5") y `enviar(t,a)` (mensaje que pasa a ENVIADO), los dos en `videos/007-turbo/escenas.js`. Copiarlos en los próximos.
- Para videos cortos de humor: voz seria, cosas ridículas, 3 a 5 pasos que escalan, 25 a 35 s. Sin armas ni violencia de pareja: el chiste va con el auto.
- No tomamos "comenta la palabra y te mando algo": no hay nada que mandar.
- No sabemos cuántas vistas o compartidos tienen estos dos: se aprende la técnica, no es prueba de que rindan.

## Descargar la voz
Si el enlace con `attachment` no baja, abrir en el navegador integrado el otro enlace (`media[0].url`). Puede quedar una ventana de "Guardar" que solo Pedro puede aceptar.

## Correcciones de Pedro en el turbo (29 dic) - no repetir
- Nada de saltos: antes de pasar de la comparación (asado) a la máquina, explicar qué tienen en común y llevar la cámara de una a otra.
- La máquina se muestra DENTRO del auto y diciendo dónde va cada pieza. Primero el auto entero, después el acercamiento.
- Las piezas van donde van de verdad: el turbo cuelga del múltiple de escape, al costado del motor, nunca debajo. Motor atravesado de tracción delantera: múltiple de escape y turbo hacia el FRENTE, admisión hacia la cabina, y el escape baja y pasa por debajo hacia atrás. El intercooler detrás del parachoques. Antes de dibujar, anotar la ubicación real de cada pieza.
- El auto de un personaje es siempre el mismo modelo: copiar el existente (`cu` + `ru`), no dibujar otro.
- Objetos cotidianos al derecho y reconocibles: la parrilla es un medio tambor abierto hacia ARRIBA.
- Mirar la hoja de cuadros completa y preguntarse "¿un mecánico se reiría de esto?" antes de mostrarla.

## Cómo se arma una máquina en cámara (Pedro, 29 dic)
- **Todo conectado siempre.** Las cañerías parten como un circuito entero que ya funciona. Cuando llega una pieza, el tubo se abre en ese punto, la pieza entra en el hueco y el tubo se cierra contra ella. Si la pieza va lejos (intercooler, radiador), el tubo se estira hasta allá. Nunca puntas sueltas flotando.
- Se diseña al revés: primero la máquina terminada y correcta, después se le van sacando piezas para saber cómo parte cada etapa.
- Una pieza de referencia (el motor) no se mueve nunca; lo demás aparece, se estira o se va alrededor de ella.
- Lo que sigue en pantalla se queda en su lugar: no borrar y volver a dibujar.
- Orden de cada cambio: la voz nombra el problema, el tubo se abre, entra la pieza, se cierra, y recién ahí sale el nombre.
- En 3D: `flex` + `mezcla` en `videos/007-turbo/escena3d.js`. En 2D: mezclar los puntos de la ruta con el mismo sistema.

## Entusiasmo y solución tonta primero (Pedro, 29 dic)
- Antes de la solución buena, probar una mala que da risa y falla: "¿Y si lo tapamos? ¡No po, se ahoga el motor!". Recién ahí llega la pieza de verdad.
- Voz con ganas: signos de exclamación en el problema y en el nombre de la pieza, y `[excited]` al inicio del texto en ElevenLabs.
- Decir el nombre técnico cuando existe (papel microporoso, geometría variable, elemento filtrante), explicado con algo de la casa.
- No saltarse problemas reales de la máquina: preguntarse "¿y qué le falta para que un mecánico diga que está completa?" (filtro de aire, hoyo en bajas).

## Método "pasa a paso con rebobinado" (estudiado en un reel de frenos con 363 mil me gusta, 29 dic 2026)
Pedro lo mandó como referencia. Se copia el método, nunca sus dibujos, frases ni personajes.
- Empieza con la solución más tonta, ya en acción desde el primer cuadro.
- Un solo lugar y un solo objeto en todo el video. El objeto se vuelve transparente para ver la pieza trabajar.
- Título de capítulo arriba en 2 a 4 palabras, con la palabra clave en amarillo. Cambia con cada invento.
- Cada pieza se nombra con una etiqueta solo cuando aparece.
- Cuando algo falla, timbre rojo ("¡SIN FRENOS!") y después **rebobinado** de medio segundo (`tReb` y `rebobina` en kit2d.js). Eso explica por qué se vuelve a empezar.
- La cámara va del plano general a la pieza y vuelve. Nunca queda quieta más de 3 segundos.
- Al final se arma todo de nuevo y se ve completo.
- Duración: hasta 126 s si cada 5 a 8 s aparece un problema nuevo.

## Receta "inventado con un palo" (reel de frenos completo, 126 s, 363 mil me gusta)
Se copia el método, nunca dibujos, frases ni personajes. Plantilla para el guion:
1. **0 a 9 s, la solución más tonta ya andando** (frenar con la chancla). Funciona un segundo, se sube la exigencia ("a 60 por hora") y sale pésimo, con choque y todo.
2. **Cada invento arregla justo lo que falló antes y crea el problema siguiente.** La cadena: chancla se quema → taco de madera se come la llanta → disco de fierro prende el taco → pastilla aguanta → falta quien la apriete → pedal y mangueras → falta fuerza → servofreno → se traba la rueda → ABS → la pastilla se gasta → lengüeta que chilla.
3. Un problema nuevo cada 5 a 12 s. Cada falla: timbre rojo de 2 a 4 palabras, y rebobinado.
4. **Un chiste que vuelve:** choca contra la misma casa dos veces ("¡otra vez la tele!"). La segunda vez da más risa que la primera. Elegir uno por video.
5. Mismo auto y misma calle siempre. Auto transparente. Título arriba con la palabra clave amarilla.
6. Números que se ven (10 mm → 2 mm → 0, 15 veces por segundo).
7. **Cierre útil:** "si chilla, revisa tus pastillas". Después se arma todo de nuevo: "construiste los frenos".
Tema elegido por amplitud: en el mismo canal, lo que todos conocen (limpiaparabrisas 1 M) le gana 10 veces a lo de nicho (diésel desbocado 106 mil).

## Receta del chistoso exagerado (3 reels que mandó Pedro, vistos cuadro a cuadro, 29 dic 2026)
**Castor (27 s) y excavadora con tacones (22 s), misma cuenta. Partes iguales:**
1. 0 a 10 s: dato REAL y rápido, con pregunta falsa ("¿se los lava? De hecho, no: es hierro"). Eso lo hace compartible: "mira, sabías que...".
2. Segundo 9 a 16: la bisagra, "¿pero qué pasaría si...?" (mordiera metal, usara tacones).
3. **Escalera:** la misma idea crece cada 1,5 a 2 s: un diente, "más", "¡y MÁS!", "¡Y MÁÁÁS!". El texto crece con ella y pasa de blanco a amarillo a rojo.
4. Cambio de escala: cara → bosque → planeta partido en dos. Siempre un peldaño más de lo que uno espera.
5. Nombre tonto que se queda pegado ("castor sierra", "excavadiva"). Es lo que la gente comenta.
6. Termina en lo más alto, sin explicar ni despedirse.
**Motivación (17 s, 554 mil me gusta):** 11 s serios de consejos sanos, un segundo y medio de silencio con cara seria, y remate seco al revés. El silencio antes del remate es la mitad del chiste.
Reglas: el objeto o animal tiene cara y reacciona (mucha risa está en la reacción); agacharse antes del golpe; aplastar y estirar; nada de sangre; humor sin burlarse de cómo es la gente.
**Herramientas:** poner `/*piezas*/` en escena3d.js y `X=Exagera(E)`: `X.carita(s).pon({ojos,mira,cejas,boca,parpado})` le pone cara a cualquier cosa, `X.anticipa`, `X.gelatina`, `X.estira`, `X.tiembla`, `X.pedazos`, `X.polvo` (atrás del personaje, no en la cara), `X.onda`. En escenas.js: `gritazo(t,t0,'¡MÁS!',nivel 0..3,{y})` y `rayasVel(t,1)`. El grito va arriba (y=470) si tapa la cara. Ejemplo completo en videos/_ejemplos/tostadora.js.

## Sonidos reales (29 dic 2026)
25 sonidos CC0 en motor/efectos/reales, se usan igual que los otros en guion.json: `["portazo",escena,"palabra",n (cuál vez que sale la palabra, 0),duración,volumen,atraso en segundos]`. El golpe cae justo en la palabra. Efectos unos 6 dB bajo la voz, música 18 a 20 dB bajo la voz, un sonido principal a la vez, y uno que sube antes de cada revelación. Pedro todavía no los escucha: ajustar cuando opine.

## Cámara viva y medidor (29 dic 2026)
- `window.VIVO2D=1` en escenas.js: la cámara 2D respira, se acerca, y se sacude en los golpes. Más estela en lo rápido. Usarlo en todos los 2D nuevos.
- `medidor(t,'AGARRE',[[0,10],[2.4,45]],{mal:'bajo'})`: reloj que muestra qué tan bien funciona cada solución. Muy bueno para la receta del palo.
- `tag()` se achica solo para no salirse.

## Actor 2D: personajes que actúan (31 dic 2026, motor/actor2d.js, se carga solo con "kit":1)
Reemplaza a `cara` + `torso` + `brazo` en los videos nuevos; los viejos siguen igual. Ejemplo: videos/_ejemplos/actor2d.js.
- `const ana=Actor2D({peinado:'cola',polera:'#ff7a45'})` y en la escena `ana.dibuja(t,[[0,'calma'],[1.2,'susto'],[2.6,'risa']],{x:540,y:1500,s:1})`. `y` es el suelo; mide unos 800 px con s=1 y necesita unos 150 px libres arriba para el salto y el pelo.
- **El golpe del gesto cae justo en su segundo**: poner ahí `at(...)` y el sonido. La preparación (se agacha y cierra los ojos) parte 0,3 s antes. Dejar 1 s o más entre gestos fuertes.
- 16 gestos: celu (mira el celular), llama (celular al oído), calma, susto, miedo, risa, enojo, pena, orgullo, duda, piensa, apunta, celebra, cansado, plancha (mano en la cara), pillo. Se retocan con un tercer valor: `[4,'apunta',{gx:.6,px:.8}]` (gx gira la cara, px mueve la mirada, e:0..1 fuerza del salto).
- Peinados: corto, cola, melena, pelado, gorro. `lentes:1`: en los sustos se le caen y se ven los ojos, así el Maykol 2D puede actuar.
- `habla:habla(t)` mueve la boca, `mira:[-1..1,-1..1]` dirige ojos y cara. Devuelve `manos` y `cabeza` en pantalla, para poner un objeto en la mano.
- Dos personajes: `semilla` distinta en cada uno, y la reacción 0,1 a 0,2 s después de lo que la provoca.
- **Camina y corre (2 ene 2027):** en vez de `x`, `va:[[0,200],[1,200],[3,700],[4.2,-100,'corre']]` (segundo, x). Los pies se clavan en el suelo, gira solo, se agacha antes de partir, se echa atrás al frenar y levanta polvo al correr. Ejemplo: videos/_ejemplos/caminar2d.js.
  - Ritmo natural con s=1: caminar 250 a 350 px por segundo, correr 900 a 1.200. Dejar 0,3 s quieto antes de devolverse; si no, la pierna se estira de más.
  - `lado:-1` o `lado:1` lo deja en tres cuartos estando quieto: usarlo para dos que conversan. No hay perfil completo ni espalda.
  - `cosa:'celular'|'llave'|'llaves'|'caja'|'bolsa'` en la mano que mira a la cámara (`{d:1,tipo:...}` para elegir mano, o una función propia).
  - Cámara que lo sigue: `X=Actor2D.sigue(va,t,s)-540; patio(X/1.2,1500); c.translate(-X,0)`.
  - Sonido de pasos: `window.PASOS=[[va,s,'paso'|'pasto',volumen]]`, y `python3 motor/render.py carpeta pasos` ANTES de sonidos.py. En `sonidos` ahora también se puede poner un segundo exacto: `["bien",0,"@seg",7.45,.5,.5]`.

## Cómo camina y corre un personaje (2 ene 2027)
- Caminar: 12 cuadros por paso a 24 por segundo (lento 14 a 18, rápido 8 a 10). Contacto, abajo (justo después), paso, arriba. Talón, planta, y la punta es lo último que se levanta (blog.animschool.edu, cursa.app).
- Correr: 8 a 12 cuadros por paso según cursa.app; Adobe habla de 8 dibujos por ciclo. Uso 6 a 7 porque en dibujo animado se ve con más apuro: criterio mío. Siempre uno o dos cuadros con los dos pies en el aire, codos doblados (estirados parece marcha), todo el cuerpo inclinado y no solo la cintura.
- Brazo contrario a la pierna, y la mano llega un poco después. El pie resbala cuando el cuerpo avanza distinto que el paso: por eso aquí se calcula desde las pisadas.
- Ninguna fuente da grados de inclinación ni cuánto sube la cadera: esos números son míos, a ojo.

## Cómo reacciona un personaje (31 dic 2026)
- Orden del susto: quieto → preparación al revés (cabeza abajo, hombros arriba, ojos cerrados) → golpe (todo estirado, ojos abiertos) → asentarse en una versión más suave. A 24 cuadros: 4 + 7 + 7; versión de dibujo animado clásico: 6 de preparación y 1 de golpe. El golpe va recto, sin suavizar; lo otro sí (schoolofmotion.com/blog/how-to-animate-character-takes).
- Aplastar abajo, estirar arriba y siempre el mismo volumen. Pelo y ropa siguen moviéndose cuando el cuerpo ya paró. Nunca los dos lados iguales (learn.toonboom.com, adobe.com principios de animación).
- El atraso de 1 a 2 cuadros entre ojos, cabeza, brazos y manos es criterio mío: ninguna fuente da el número.
- Inicio, medido en 46 Shorts animados de más de 60 millones: 43 ya se mueven en el primer segundo; 16 de 18 explicativos no cortan en los primeros 6 s; los de personaje muestran una cara en el primer cuadro (22 de 28) y los explicativos casi nunca (5 de 18). Son solo ganadores, y 12 de los 18 son de Zack D. Films (cleancapture.co.uk/animated-shorts-hook-study).
- Alan Becker ("Animation vs. Math", 26 millones en un mes): monito de palo sin diálogo; lo sostienen la cámara, el ritmo y que el problema va creciendo (cartoonbrew.com).
- Canales de cuentos dibujados (TheOdd1sOut, Domics, JaidenAnimations): mismo personaje siempre, cara redonda, se distingue por el pelo; poca animación y mucha historia con comienzo, medio y final (oldjournal.animationstudies.org/?p=1617).

## Bocas que hablan y estela en 3D (29 dic 2026)
- `habla(t)` devuelve de 0 a 1 el volumen de la voz en ese momento (lo saca solo de voz.wav). Ej.: `ca.pon({boca:.7*habla(t),ojos:1+.15*habla(t)})`.
- `window.ESTELA3D=[[1,1.35],[5.6,7.1]]` en escenas.js: estela solo en esos tramos rápidos. Dibuja 7 veces, así que solo tramos cortos.
- Guiones listos para hacer en la carpeta guiones/.

## Qué separa 5 mil de 5 millones en el mismo canal (4 cuentas, ~115 reels mirados, 29 dic 2026)
**Inventos y "cómo funciona" (beltrix.ai).** Arriba: lavadora nueva 6,1 M, frenos que chillan 4,6 M, ventilador que zumba y no gira 834 mil, mudarse con el refri acostado 391 mil. Abajo (3 a 10 mil): Torre Eiffel, Titanic, basura de Nueva York, ventanas de avión.
- La fórmula de arriba: **cosa que TÚ tienes + síntoma o momento exacto + "no hagas X todavía"**. "Si tu ventilador zumba pero no gira, no lo tires todavía".
- La curiosidad "¿sabías que...?" de algo lejano no despega. La historia va adentro del video, nunca como título.
- El canal tenía videos de 3 a 10 mil por semanas y se disparó al cambiar a cosas de la casa. Paciencia, y copiar la fórmula del que suba.
- **Pieza nueva verde limón:** cada pieza aparece pintada verde limón y a los 1 a 2 s toma su color. Usar `X.nueva(malla,t,t0,'#color')`.
- Una sola pieza de casa como escenario (pieza, taller) con mesa y objetos de verdad.

**Chistoso con animal (fisicaescondida).** Vaca que traga imán 1,4 M, castor 576 mil, perro que se centrifuga 566 mil, excavadora con tacones 271 mil, gato 116 mil. Sus videos de máquinas serias: 3 a 8 mil. O sea: **animal o cosa con cara + dato real de su cuerpo + exageración + nombre tonto** ("vacaimán", "perronado"). En la descripción aclaran qué parte es cuento.

**Consejo con plan absurdo (animadosiaco), 2,4 a 14,5 M:** "¿Qué hacer si [problema de todos los días]? Lo recomendable es [consejo normal]... y NO [máquina ridícula descrita con datos técnicos exactos: 95 toneladas, resorte de titanio, 7.500 HP, 420 km/h]. Ya que si no, te quedas sin [cosa]". 24 s. La cámara recorre la máquina pieza por pieza mientras dicen los datos. Nosotros lo hacemos con autos, vecinos y pega, **nunca contra la pareja ni con daño a una persona**: la víctima es un objeto.
- Primeros 3 s: la situación. 3 a 6 s: el consejo sensato. 7 a 20 s: la máquina. Final de 2 s.
- Es la fórmula con más alcance de todo lo estudiado y calza con lo que sabemos hacer: mecánica exacta.

## Piezas 3D y fondos: lista completa. Se cargan con /*piezas*/
- **`RX=RayosX(E,grupo,{eje:'y'}); RX.pon(k)`** (k de 0 a 1): un barrido de luz deja la carcasa de vidrio y se ve la máquina trabajando adentro. Sirve para cualquier máquina o auto. En `grupo` va solo la carcasa, nunca lo de adentro. Moverlo antes de `pon`. Durar 0,8 a 1 s, con sonido `subida`.
- **`A=AutoEntero(E,{color})`** el auto por dentro, entero y conectado: motor atravesado, caja de 5 marchas con dientes que calzan, diferencial, palieres, escape, estanque, radiador, frenos, dirección y suspensión. Para mostrar **dónde va** cada pieza en cualquier video de fallas. Ejemplo: videos/_ejemplos/auto_entero.js (y su .escenas.js con etiquetas que siguen a la pieza).
  - `A.pon({t,rueda,marcha:1..5,dir,pisa,flujo})`: todo se calcula desde el giro de la rueda. `flujo:1` hace correr gotas por los tubos.
  - `A.rx.pon(k)` carrocería, `A.rxRuedas.pon(k)` ruedas, `A.rxCaja.pon(k)` caja de cambios.
  - **`A.sistema('frenos',k)`**: ese sistema con su color y el resto gris. Uno a la vez; es lo que hace que se entienda en el teléfono. Nombres: motor caja traccion escape combustible frio aire frenos direccion suspension electrico chasis.
  - `A.enPantalla('motor')` da el punto para la etiqueta. De cerca, esconder lo que tapa (`A.auto.carro.visible=false`, `A.G.electrico.visible=false`) y usar `E.post.uniforms.g.value` más bajo de lejos, para que la tinta no ensucie.
  - La pared de `MU.taller()` está en z=-4: la cámara no puede pasar de z=-3,4.
  - Es un auto tipo: no decir "en tu auto el catalizador va aquí", cambia según el modelo.
- `python3 motor/ayuda/choques3d.py carpeta t1 t2`: dice qué piezas de AutoEntero se atraviesan (la escena debe dejar `window.AE=A`). Salen también las uniones normales; mirar las que no corresponden.
- **`LV=Lavadora(E)`** carga frontal entera: `LV.pon({t,ang,centri,desb,agua,calor,puerta,giroC,patas})`, `LV.rx.pon(k)`, `LV.corte(true)` (mirarla desde +X). La ropa sube y cae al lavar, y se pega a la pared al centrifugar; con `desb:1` se junta a un lado y la cuba baila con sus resortes, amortiguadores y mangueras. Al pasar de lavar a centrifugar, dar `giroC` para que la ropa no salte. Lista para "si tu lavadora camina sola". Ejemplo: videos/_ejemplos/lavadora.js.
- `M4=Motor4(E); M4.gira(ang)`: motor de 4 cilindros armado desde cero, orden 1-3-4-2, árbol de levas a mitad de vueltas. Usar para sincronización, válvulas, compresión y bujías.
- `L=Limpia(E); L.gira(ang)`: limpiaparabrisas completo (tornillo sin fin, corona, manivela, varillas), barrido de 101 grados.
- Pieza nueva `Wankel(E)` (motor/piezas/wankel.js): rotor, caja y cámaras con la fórmula real (epitrocoide); `W.fase(i)` dice en qué tiempo va cada cámara. Ejemplo: 047.
- `F=Freno(E); F.pon({ang,pisa,calor,gasto,fluye})` disco, mordaza cortada, pistón, pastillas que se gastan, lengüeta.
- `D=Diferencial(E); D.pon({car,dif})` dif = cuánto se adelanta una rueda. El promedio siempre es la corona.
- `B=BombaPozo(E); B.pon({ang,agua,sale,t})` pozo cortado con capas de tierra, 4 etapas, gotas que suben.
- `MU=Mundo(E)`: `MU.cielo('dia'|'tarde'|'noche')` (llamarlo primero), `MU.nubes(7)`, `MU.pasto(1400,18,{calle:[z,ancho]})`, `MU.calle({z,an})`, `MU.barrio(7,-7)`, `MU.taller({y})`, y en cada cuadro `MU.t(t)`.
- Sonidos propios de dibujo animado: pito_sube, pito_baja, boing, boing_chico, bocina, salpica, xilo_sube, xilo_baja, disco_raya, redoble, remate, golpazo, subida, grillos, aplauso, zas. `subida` y `redoble` terminan justo en la palabra.

## Comercial falso (reel "inmunidad diplomática", 109 mil me gusta y 739 comentarios, lo mandó Pedro el 29 dic)
Se toma una maña que todos odian y se vende como producto premium, con voz de locutor serio.
1. 0 a 8 s: el invento con nombre rimbombante y focos de teatro. 2. Qué hace, con ejemplos que todos han sufrido. 3. "Además incluye..." (función absurda con reloj que miente: "cinco minutitos" → 45:00). 4. Requisitos: permiso NO, esfuerzo UN DEDO, caradura 99 %. 5. Remate que deja en vergüenza al que lo hace.
- Se comenta porque todos conocen a uno. Cierre: "¿a quién conoces?".
- Nunca copiar su botón ni sus frases: buscar otra maña (el intermitente, el que va pegado atrás, el que toca la bocina apenas da la verde, el carro del súper botado, "ya voy llegando").

## Servicio puro (reel de filtro de cabina y aire acondicionado, 24 mil me gusta, 179 s, lo mandó Pedro el 29 dic)
Un solo auto transparente y todo el sistema recorrido: filtro sucio → humedad → moho → qué hacer → no usar hidrolavadora en el condensador → apagar el A/C 2 o 3 minutos antes de llegar. Aguanta 3 minutos porque cada parte trae un consejo que se puede hacer hoy, gratis. Versión nuestra: 50 s, "si tu auto huele a calcetín al prender el aire".

## Calidad al publicar (29 dic 2026)
- Pedro avisó que un video recién subido se veía mal. Medido: a los 18 minutos Instagram lo daba en 720x1280 y a los 35 minutos ya en 1080x1920. **Recién subido se ve peor y mejora solo.** Subir con tiempo antes de la hora fuerte.
- El grano de imagen (17) se comía casi la mitad del peso y ensuciaba al comprimir. Quedó en 5 (apenas para que los degradados no hagan franjas). No volver a subirlo.
- `bash motor/ayuda/rehace.sh NNN-nombre` vuelve a dibujar un video y mide que siga siendo el mismo.

## Actores y escenarios hechos piezas (29 dic 2026)
- `AutoMK(E,{color})`, `cabezaMK(E,{gorro,lentes,pelo,piel})` (con `.boca(0..1)` para hablar), `Casa(E,{an,al,fo,col,techo})`, `Grua(E)` con pluma, cable e imán. El vecino con bigote: `cabezaMK(E,{gorro:'#8fd0f0',lentes:false,pelo:'#8a8f9c'})` y pijama '#9bb8e8'. Es un personaje fijo del canal.
- Tres modelos para copiar: videos/032-tostadora (dato real y exageración), videos/033-vecino (consejo con plan absurdo), videos/034-limpiaparabrisas (inventado con un palo, con medidor, rebobinado, verde limón y chiste que vuelve).
- Cámara por lista de claves `[tiempo,[x,y,z,mirarX,mirarY]]`: es lo más cómodo para que nunca quede quieta (ver 034).

## Publicar (desde el 29 dic 2026)
Metricool gratis permite 20 publicaciones al mes contando cada red: se acabó en diciembre. Instagram se publica por vidIQ: subir el video con su enlace de GitHub, crear el borrador y programarlo (0 créditos), a una hora de distancia o más entre videos.

## Voces
Antonio es la voz principal: en la medición es la que más cambia de tono (6,1 semitonos, contra 3,6 a 4,2 de las otras). Para humor se prueba Nestor, `docnJuK8quOBUXe3sDlt`, y se compara cómo le va.

## Gancho de "te dejo con las ganas" (reel de quedarse sin frenos, 130 mil me gusta, visto el 29 dic 2026)
Pedro lo mandó y lo explicó: "te dice que todos los autos tienen pero no te dice, es como para engancharte". Se usa el método, no sus frases ni dibujos.
1. **0 a 5 s:** una situación de miedo que le pasa a cualquiera, y el error que casi todos cometen. Se muestra qué pasa si lo haces.
2. **5 a 10 s, la promesa sin decir qué es:** la solución ya la tienes (en tu auto, en tu casa, en tu cuerpo) y casi nadie la usa. No se nombra ni se dibuja: silueta, signo "?" o caja cerrada.
3. **10 a 25 s:** cómo se llegó a ese problema, con apuro (reloj, curva que se acerca) y una cuenta: "te quedan tres oportunidades".
4. **La respuesta por partes:** un intento a la vez. Cada uno ayuda y deja una duda que empuja al siguiente ("¿y si la curva ya está encima?").
5. **Dato que sorprende** cerca del final, y remate: "no falló de repente: te venía avisando".
6. **Cierre útil:** qué hacer antes, y "guárdalo para...".
Reglas: la promesa se cumple siempre dentro del video y antes de los últimos 15 s. No se promete algo falso ni se exagera ("todos" solo si son todos). En seguridad, lo urgente nunca se deja en suspenso en el texto de la publicación: ahí van los pasos completos y las fuentes.
Usarlo en al menos 2 de los 6 videos del día, y no en todos, para que no canse.

## Movimientos y modelos 3D libres
- KayKit (licencia CC0, se clona desde GitHub): `git clone --depth 1 https://github.com/KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0`. Cada personaje .glb trae 76 movimientos: caminar, correr, saltar, sentarse, celebrar, caerse, recoger. Pendiente de probar: pasar esos movimientos al Maykol (mismo dibujo de siempre, solo cambia cómo se mueve).
- Quaternius y Kenney (CC0): animales, autos y casas. Bajan de su página, no de GitHub.
- Mixamo: sirve para videos, pero sus archivos originales NO se pueden dejar en este repositorio, porque es público.

## Maykol con movimientos reales y modelos (29 dic 2026)
- **Cuerpo entero:** `const M=Cuerpo(E,{cabeza:mk.clone()}); M.pose('Walk_Loop',t,{x,z,giro,vel})`. Hay 32 movimientos en motor/mov/mov.json: caminar (0,95 m/s), correr (4,9 m/s), arreglar de rodillas, conducir, sentarse, hablar, bailar, empujar, caerse, recoger. `con:['Idle_Loop',t2,k]` mezcla dos. Pedro pidió que el pecho no se vea grande: no volver a agrandarlo. Ya no se usan personajes tiesos.
- **Modelos:** `Modelo(E,'Cow',{alto:1.7}).pose('Run',t,{x,z,giro})`. Hay 325 en motor/modelos (todos CC0): 19 animales animados y herramientas, autos, comida, casas y personas quietas. Los quietos se ponen con `pose(null,0,{x,y,z,giro})`. Ejemplos en videos/_ejemplos.
- El nombre va escrito tal cual en `Modelo(E,'nombre'`, porque render.py lo lee de ahí para cargarlo.

## Qué dicen los números de la cuenta (Metricool, 11 reels, 29 dic 2026, cuenta de 1 día y 8 seguidores)
- Salta en los primeros 3 s: 22 a 38 %. El promedio de cuentas chicas es 65 %. **Los inicios funcionan.**
- Se ven 30 a 46 s en promedio (el promedio de Instagram es 8,5 s). Los videos largos pierden gente pasada la mitad.
- Me gusta: 4 a 8 % de las personas. Un canal de 170 mil seguidores del mismo tema tiene 4 a 9 % de las vistas. **Los me gusta están bien.**
- **Lo flojo: compartir (0 a 0,9 %) y comentar (casi 0).** El mejor fue el check engine (12 compartidos): sirve para mandarlo a alguien que lo necesita. El escáner fue el más guardado (18).
- El inicio más débil: refrigerador, check y luz de aceite (37 a 38 % saltó). El mejor: termostato (22 %).
Qué hacer en cada video nuevo:
1. Una razón para mandarlo, dicha con la voz y dibujada: "mándaselo al que siempre...", con una persona reconocible (el cuñado, el que maneja con el pie en el embrague).
2. Terminar con una pregunta de elegir entre dos, fácil de responder ("¿eres del equipo agua o refrigerante?"), no con una pregunta abierta.
3. Una frase o cuadro que valga la pena guardar: lista corta en pantalla 2 s.
4. Durar 30 a 45 s (medido: lo que va después del segundo 45 casi nadie lo ve). Más largo solo si hay un problema nuevo cada 5 a 8 s.
5. Último cuadro que empalme con el primero, para que se repita.

## Ritmo e inicio (estudiado en reels de 1 M o más y en mediciones de otro animador 3D)
- El reel más visto que se estudió (turbina, 1,3 M) dice y **muestra** la versión absurda en el primer segundo: la turbina se desarma y en su lugar queda una persona amarrada echando fuego. No se describe: ocurre.
- Algo nuevo cada 0,7 a 1,2 s. Nunca pasan 2 s sin que cambie algo. Uno a la vez.
- La cámara nunca queda quieta: acercar, girar un cuarto de vuelta o seguir lo que se mueve. Entre el segundo 1 y el 2 se mete hacia adentro.
- Cada cosa que nombra la voz aparece a menos de 0,2 s de su palabra.
- El mismo objeto acompaña todo el video y vuelve al final.
- El sujeto ocupa del 35 al 60 % del ancho, centrado, y nada importante bajo y=1500.

## Método de los que explican máquinas en 3D (leído el 30 dic 2026 y el 1 ene 2027, no visto cuadro a cuadro)
- **Muchas capas transparentes confunden** (Li y otros, 2007, "Interactive Cutaway Illustrations"): mejor una sola capa de vidrio, sacar lo que tapa, color fuerte en lo que importa y lo demás apagado. De ahí salió `A.sistema`. El vidrio gusta más al público que el despiece, aunque muestra menos (khulsey.com).
- Jared Owen (podcast TubeTalk, jun 2026): unas 200 horas por video y temas que no pasan de moda ("cómo funciona por dentro"), no modas.
- Inside Machines (blenderartists.org, dic 2026): corte de una máquina cotidiana y cierre con vista desarmada, con etiquetas.
- Enviar: Mosseri dice que los envíos por persona alcanzada son lo que más se relaciona con el alcance, "en mi experiencia" (socialmediatoday.com, 2024): es opinión, no dato. Pedirlo por situación ("mándaselo al que...") y no por cantidad (influencermarketinghub.com, también opinión). No se encontró una cifra confiable de cuánto es normal.
- Zack D Films, "How Stitches Work" (253 M en 31 s, cifra que da el análisis): la aguja ya está en la piel en el primer cuadro y el video termina apenas responde la pregunta. Nada de despedida larga. Es la lectura de un analista, no una medición.
- Jared Owen: primero anima y después calza la voz; muestra la animación gris a la familia antes de dibujar en serio.
- Lucas Beissel (arma por dentro, estilo Matt Rittman): cada pieza tiene un número que la pasa de normal a resaltada o transparente. De ahí salió `RayosX`.
- scroll.engineer: empieza con una pregunta concreta y el dibujo responde justo esa pregunta, no adorna.
- Vista desarmada: mover por grupos, en una sola dirección, 4 a 10 s. Gareth Fowler: pocos cuadros clave, solo gira el cigüeñal y lo demás se calcula.
- El largo por sí solo casi no cambia las vistas (176 mil TikToks de más de mil me gusta, datos de Revid, que vende una herramienta).
Fuentes: danielrusnok.substack.com/p/how-a-faceless-channel-engineered, blendernation.com/2018/11/19/meet-the-artist-jared-owen, 80.lv (KelTec PLR-16 y Mechanical Animation), alici.ai/formulas/creators/scroll-engineer, xo3d.co.uk, revid.ai/blog/the-anatomy-of-a-viral-short-2026.

## Ritmo de cortes medido en 4 canales animados (leído el 2 ene 2027, no visto cuadro a cuadro)
| Canal | Largo típico | Segundos por plano | Palabras por minuto | Inicio más usado |
|---|---|---|---|---|
| Zack D. Films (3D) | 35 s | 2,5 | 168 | historia ya empezada |
| Low Poly Shorts (3D) | 44 s | 2,45 | 213 | imagen rara |
| The Infographics Show (2D) | 34 s | 3 | 205 | tema prohibido o choque |
| Kurzgesagt (2D) | 71 s | 3,5 | 159 | pregunta |
- Primer plano de 1,7 a 2,45 s. El 2D aguanta planos más largos que el 3D, siempre que algo se mueva adentro. El texto en pantalla cambia unas 40 a 55 veces por minuto en los de 3D y 11 a 14 en los de 2D.
- Son 8 videos por canal, medidos por reelpantry.com, que vende una herramienta: pista, no regla. Nadie publica compartidos.
- Kurzgesagt: una docena de versiones del guion para sacar lo que sobra, una comparación visual por escena, y la voz manda los tiempos del dibujo (kurzgesagt.org/youtube).
- Cámara, luz y sonido: ninguna de estas páginas los mide.

## Aprender solo: medir y repetir lo que pega (Pedro, 29 dic 2026)
Pedro: "la idea es que tú mismo te des cuenta que pega y que no y con eso hacer más vídeos de lo mismo".
1. Cada noche, pedir a Metricool (blogId 9379034) los campos IGRE02,03,23,11,10,07,12,21,24,27,28,30,29 de los últimos 30 días, con resultado a archivo, y correr `python3 motor/ayuda/mide.py archivo.json`. Guarda resultados.json y muestra el ranking. Los reels salen ahí aunque se publiquen por vidIQ.
2. Cada video nuevo se anota en categorias.json: tipo (falla, mito, dato, invento, humor) y tema.
3. **3 videos al día** (desde el 31 dic 2026): 1 "más de lo que pega", 1 chistoso en 3D y 1 experimento con un tema que no se haya probado.
4. "Más de lo mismo" es repetir la fórmula del ganador (tipo de pregunta, tema, inicio, forma de compartir), nunca el mismo video.
5. Con menos de 3 videos en un grupo, la nota es una pista. No se abandona un tipo por un solo video malo. Si un tipo queda bajo 70 con 4 o más videos, se deja descansar.
6. Un video que pasa de 3 veces las vistas normales manda: al día siguiente se hacen 2 de su familia.
7. Anotar aquí abajo, en una línea con fecha, qué se aprendió y qué se cambió.

### Bitácora
- 2 ene 2027 (investigación, 03:50, 50 reels por Metricool): igual que la medición de la 01:30, sin cambios de rumbo. Inicio sano (salta 16 a 40 %); flojo compartir (mediana 1 por video) y comentar. El Salchicamión sigue con 55 compartidos. Los más compartidos tienen un personaje o una persona reconocible, así que se trabajó en que los personajes 2D caminen, corran y lleven cosas. Que eso suba los compartidos no está probado: medirlo cuando se use.
- 2 ene 2027 (01:30, 50 reels por Metricool, más 052 por vidIQ porque todavía no salía ahí): sigue la prueba hasta la comparación de esta noche, así que no se hizo ni programó nada. **Se despegó el SALCHICAMIÓN (052): con 12 h lleva 4.047 vistas (mediana de la cuenta 1.539), 220 me gusta, 15 guardados y 55 compartidos; el segundo más compartido, 037 playa, tiene 17.** También es el más compartido de TikTok (10 con 271 vistas). Es un solo video, con menos de 24 h: pista fuerte, no conclusión. Ojo: cambió todo a la vez (animal + máquina con palabra inventada, Blender "de película", dos voces), no se sabe cuál de esas cosas pesa; 048 burrodózer usó animal + palabra inventada y quedó en 105. Su inicio es de los flojos (salta 37 %): no ganó por el gancho. El resto casi no se movió desde ayer. Notas: mitos 146 (5), fallas 131 (5), datos 123 (7), inventos 106 (9), humor 100 (9), cuentos con varias voces 88 (4). Comentarios: 5 en los 51 reels. Propuesta para la comparación (no aplicada, los chistosos siguen en pausa hasta que Pedro elija): 1 de la familia del Salchicamión, y fallas o mitos en lista guardable.
- 2 ene 2027, TikTok (25 videos): siguen en 0 vistas exactas 7 (excavadora, presión, aire, RETRO, turbo, caja, vecino) más amigo, y check en 1; todo lo publicado desde el 31 sí salió (68 a 271). Arriba: ventanas 822, Maykol BM 743 (7 compartidos), bencina 97 660. Ninguna publicación fallida; quedan 15 agendadas hasta el 6 de enero.
- 1 ene 2027 (investigación, 03:46, 49 reels por Metricool): igual que la medición de la 01:30. Inicio sano (salta 16 a 40 %), comentarios casi 0 y compartir flojo. Fallas y mitos siguen siendo lo más guardado, así que hoy se hizo el auto entero por dentro, que sirve para todos ellos. Que eso suba compartidos no está probado.
- 1 ene 2027 (01:30, 49 reels por Metricool, que volvió a andar, más 051 por vidIQ; la tanda del 30 en la noche ya cumplió 24 h): sigue la prueba, no se hizo ni programó nada. **Lo nuevo: 037 playa saltó a 17 compartidos con 1.271 personas (13 por mil), el más compartido del canal; le siguen RETRO 13 y check 12.** Los tres hablan de alguien que uno conoce o de algo que le pasa al auto de uno. Lo más guardado no cambió: escáner 18, ruidos 16, excavadora 14, check 13. Notas: mitos 146 (5), fallas 131 (5), datos 124 (7), inventos 106 (9), humor 101 (9), cuentos con varias voces 89 (4). Las vistas siguen sin distinguir (mediana 1.521). Más flojos: tablero 47, tostadora 50, misión 52, consejos 52. 051 "Se vende" con 6 h: 1.459 vistas, 72 me gusta, 4 guardados y 1 compartido; es pista. Propuesta para la comparación del 2 en la noche (no aplicada): repetir "te pasa a ti" con amigo reconocible (037) y fallas o mitos guardables. Ojo: 037 es uno solo, y Pedro tiene los chistosos en pausa.
- 1 ene 2027, TikTok (20 videos): 8 siguen en 0 vistas exactas (excavadora, presión, aire, RETRO, turbo, caja, vecino, amigo) y check tiene 1. Los 3 del 31 sí salieron (118 a 186). Arriba: ventanas 821, Maykol BM 733 (7 compartidos), bencina 97 546. Causa desconocida; no se volvió a subir ninguno.
- 31 dic 2026 (investigación, 04:00): Metricool sigue congelado (23 reels con números viejos), así que vale la medición de la 01:30. Punto débil: compartir (0 a 0,9 %) y comentar. Por eso hoy se trabajó en personajes que reaccionan, que es lo que piden los cuentos y los "te pasa a ti". Todavía no está probado que eso suba los compartidos: medirlo cuando se use.
- 30 dic 2026 (investigación): Metricool volvió a mandar números viejos (14-agua con 4 vistas en vez de 1.829) y pisaba los buenos. `mide.py` ahora se queda con lo guardado y avisa. El punto débil sigue siendo compartir y comentar, no el inicio.
- 29 dic 2026: primera pista, con videos de 7 a 14 horas, todavía sin 24 h: van arriba check engine (12 compartidos), escáner (18 guardados) y excavadora. Son "¿qué le pasa a mi auto?" y "te mintieron". Abajo, diferencial, Maykol BM y frenos.
- 29 dic 2026 (tarde): la amplitud del tema manda (algo que todos usan). Empezar con una persona o cosa haciendo mal el trabajo de la pieza. Los chistosos parten con dato real y escalan cada 2 s.
- 30 dic 2026 (madrugada, 24 reels, 11 con 24 h, números de vidIQ): **casi todos caen entre 1.300 y 1.800 vistas, así que todavía no hay ninguno despegado y las vistas no distinguen**; lo que separa es compartir y guardar. Arriba: check (12 compartidos), la RETRO (13 compartidos con 16 h y solo 27 s: nombra a un oficio y dice "etiqueta al operador") y escáner (18 guardados); los 6 ruidos lleva 16 guardados. Abajo: inventos largos (diferencial, frenos, embrague) y Consejos (0 compartidos). Cambio: el "más de lo que pega" será falla del auto en lista guardable de 35 a 45 s, y el chistoso irá dedicado a un oficio o persona con nombre. Descansan los inventos de más de 70 s.
- 31 dic 2026 (01:30, 48 reels, 24 con 24 h; números de vidIQ, porque Metricool traía solo 26 reels): con la prueba de 3 días en curso no se hizo ni programó nada. **Siguen arriba las fallas del auto (nota 125, 4 videos), los datos (119, 4) y los mitos (114, 5); abajo inventos (87, 6) y humor (81, 5).** Lo más compartido no cambió: RETRO 13 y check 12; lo más guardado: escáner 18 y ruidos 16. Más vistas: caja automática 2.384. De la tanda del 30 en la noche, con 2 h: solo 043 "diez lucas" partió compartido (4, y dura 11 s) y 039 copiloto va en 2.125 vistas; es pista, no conclusión. Cambio: ninguno hasta comparar el 2 de enero en la noche; ahí mirar compartidos y guardados por persona, porque las vistas se parecen casi todas (1.300 a 1.900). `mide.py` no reconocía 13 de los reels nuevos (salían sin tipo) y ya los reconoce; 049 entró como "falla".
- 31 dic 2026, TikTok: 9 de 17 videos salen con 0 vistas exactas, 7 de ellos con más de 24 h (excavadora, presión, aire, RETRO, turbo, caja, vecino); los otros van entre 46 y 795. No se sabe la causa y no se volvió a subir ninguno. Pedirle a Pedro que mire en la app si dicen "en revisión" o "no apto para Para ti".
- Medir: Metricool a veces entrega números congelados y sin los reels nuevos. Si salen iguales a los de la noche anterior, pedir `vidiq_instagram_my_post_analytics` (limit 50, 5 créditos; si no alcanza, `vidiq_daily_credits_claim` da 20 gratis al día) y pasarle ese archivo a mide.py, que lee los dos. vidIQ no trae personas: se usan las vistas.

## Errores míos con los personajes 3D (29 dic 2026) y la regla que los evita
- Dos manos izquierdas: la mano se hace por lado (`mano(1)` izquierda, `mano(-1)` derecha). El pulgar siempre queda hacia adelante con el brazo abajo.
- Manos de maniquí: nunca abiertas y tiesas. `manos:'suelta'|'puno'|'agarra'|'apunta'|'abierta'` según lo que hace.
- Mano que hace como que toca: usar `agarra:[izq,der]` con el punto real del objeto (timbre, volante, vidrio). Si `M.falta` da más de 0,02 el brazo no alcanza: acercar al personaje, no estirar el brazo.
- Dedo que apunta: el índice va AL LADO del pulgar y el pulgar se ve. Al centro parece el dedo del medio. La uña va del lado contrario a la palma.
- Cabeza flotando en un asiento o ventana: si se ve el volante, poner el cuerpo entero.
- Tobillo que sale por la suela, boca que sobresale de perfil, hueco bajo el gorro, hombro que no sube con el brazo, pies flotando: arreglados en `cuerpo.js` y `actores.js`.
- Antes de publicar algo con personajes: mirar `videos/_aud` (16 movimientos por delante, lado y atrás) si se tocó el cuerpo, y revisar en el video cada momento en que una mano toca algo. `motor/ayuda/audita_cuerpo.py` mide choques de brazos con los movimientos originales (no mide los pies ya corregidos).
- Brazos en 2D (`brazo` de kit2d): el hombro va DENTRO de la polera y centrado con el cuerpo que se mueve; si queda afuera parece una píldora suelta. Ninguna mano por delante de un disco de corte.

## Reel que mandó Pedro el 29 dic (cariositylab, Dfj3UqNIUBS: 181 mil me gusta, 60,1 mil compartidos, 85 s)
Tema: el que va lento a 70 y acelera justo cuando lo quieres adelantar. Por qué pega: a todos les pasó y todos conocen a uno, así que lo mandan.
Receta: (1) "¿Sabías que hay conductores que...?" en tono serio de documental; (2) situación normal con números en pantalla (70 km/h, 30 minutos); (3) el detalle que lo ofende, con un medidor de ORGULLO; (4) la exageración sube por escalones: Mundial, alerón, ficha técnica falsa (90 -> 900 CV), Fórmula 1 en Mónaco, trofeo; (5) se le quiebra el orgullo; (6) vuelve a ir a 70, como si nada; (7) falsa explicación científica (cerebro con trofeo adentro); (8) ciclo infinito "vuelta 2... vuelta 17"; (9) podio y consejo final. Un solo chiste llevado hasta el fondo, no muchos chistes.
Ojo: 1 cambio visual cada 2 a 3 s, mismo auto y misma ruta todo el video: lo que cambia es lo que se le agrega. Copiar la receta, nunca el tema ni el guion.

## Por qué un reel se manda y otro no (cariositylab, 36 reels mirados, 29 dic 2026)
| Reel | Vistas | Compartidos |
|---|---|---|
| El dueño del carril izquierdo | 4,4 M | 139 mil |
| El lento que acelera si lo adelantas | 2,8 M | 60 mil |
| El que no usa intermitente | 1,1 M | 33 mil |
| El que anda pegado atrás | 656 mil | 26 mil |
| El fanático del auto eléctrico | 416 mil | 21 mil |
| Tu auto cuelga de un precipicio | 12 mil | 7 |
| La historia de unos pilotos de Le Mans | 15 mil | casi nada |
Mismo dibujo, misma voz, misma cuenta: **lo único que cambia es que el video habla de alguien que tú conoces.** Hay 1 compartido por cada 2 me gusta en el mejor.
- Tono: documental que ADMIRA al culpable ("solo para seres superiores"). Nunca se enoja con él. La ironía hace el trabajo.
- Escalera de disfraces del mismo personaje: corona -> trono en el techo -> foco del cielo -> cerebro en una máquina -> escritura de propiedad.
- Científicos, ficha de especie, mapa y medidor son "pruebas" falsas de algo tonto. Un gráfico falso cada 8 a 10 s.
- La norma real va metida en el medio o al final: así también sirve.
- Cierre: "Mándaselo al que tiene el carril escriturado": una frase que ya es el insulto cariñoso.

## "Te pasa a ti" (maurii_mon_, 36 reels mirados el 29 dic 2026: ninguno baja de 160 mil, el mejor 3,5 M)
- Un solo personaje y un solo auto a medio arreglar en TODOS los videos. La gente vuelve por él. Nuestro Maykol puede ser eso.
- Segunda persona y presente: "Pasas a buscar a...". Tú eres el que va en el auto.
- Cada 6 a 8 s un detalle roto, exacto y verdadero: la manilla que sale, el asiento que es un balde, el auto que se parte juntando cables. Título grande con nombre elegante para la porquería ("BUTACA DEPORTIVA").
- El personaje jamás se avergüenza: lo dice como si fuera una mejora.
- 28 s casi sin voz: 81 mil compartidos. 85 s con relato: 66 mil. Sirven los dos largos.
- Lo más flojo fue la publicidad de un taller (6.500 me gusta contra 157 mil). Nunca meter avisos.
- Instagram (jefe de la app, oct 2026): los envíos por persona alcanzada pesan más que los comentarios para llegar a gente nueva.

## Que se vea vivo (consejos de un animador de DreamWorks, aplicados el 29 dic 2026)
- Ojos que saltan de a poquito cuando escucha, y párpado cerrado 3 cuadros: ya lo hace `cabeza.parpadea(t,{...})`. Usarlo siempre en vez de `gesto` cuando esté quieto.
- La ceja se mueve primero, 2 cuadros después el resto. Nada de los dos lados iguales: usar `ladea`.
- Peso sobre los pies; que se hunda un poco donde se sienta. Variar los golpes repetidos.
- Caras probadas en `videos/_cara`. Sin lentes el gorro va más arriba para que se vean las cejas.

## Cuenta nueva que despegó en 3 semanas (soyvatio, 36 reels, 29 dic 2026)
- Primeros videos: 2 a 7 mil ("así se protege tu cerradura": información general, 48 s, 5 compartidos). Después: 294 mil ("El cierre de tu abrigo se abre solo. No botes el abrigo", 30 s, 1.466 compartidos).
- Lo que cambió: **una sola cosa que se echó a perder, y se arregla en 30 s.** "Primero, gratis: ...". Después la opción pagada. Después "sirve también para la mochila".
- Dibujo plano, un objeto grande al medio, 1 frase corta por pantalla. Le gana a lo recargado.
- Lección para nosotros: los videos de servicio, de 30 a 40 s, con un solo problema y la solución gratis primero.

## Dilema A o B (regulafacilmx, 1,9 M y 1.378 comentarios, 29 dic 2026)
"Le echaste diésel a tu auto bencinero, la grúa demora 3 horas y te queda 5 % de batería. ¿A: lo enciendes y buscas el pueblo, o B: esperas?" y pide comentar A o B. Mucho comentario y poco compartido (800). Sirve cuando queramos que la gente opine, no para crecer.

## Lo cortito también se manda (osmanada.cl, Chile, 29 dic 2026)
Personas grabándose, no animación: 8,5 s con 1,6 M de vistas y 41 mil compartidos ("La caja de cambios ahora no cambia"); 10,7 s con 1,2 M y 40 mil. Una sola situación de pareja, frase arriba todo el rato, sin explicación. Sus videos de 60 s de la tienda: 1.700 vistas.
Prueba para nosotros: micro de 8 a 12 s, una frase fija arriba ("Tu copiloto cuando frenas un poquito tarde"), sin voz, una sola exageración. Cuesta 0 créditos y 5 minutos de dibujo.
Y de maurii_mon_: contador que baja con cada desgracia ("ALFOMBRA: -1", "GUANTERA: -1") o que suma parientes ("+ TÍA MARTA"). Hace que uno espere la siguiente.

## Receta nueva y la más fuerte que he visto (29 dic, tarde): cuentas NUEVAS con 3D igual al nuestro
- **moraoepico** (18 videos, 10,8 mil seguidores): el que menos hizo fue 25 mil vistas, el mejor 3 millones. **quepasaen3d** (argentino, 14 videos): ninguno bajo 12 mil, mejor 665 mil. **animado.y.decidido**: "cuando dejas la luz prendida" 460 mil en un día, 11,8 mil enviados. O sea: ser cuenta nueva no es excusa, es la historia.
- El de autos: "Tu amigo con escape libre" = 665 mil vistas y **25,6 mil enviados (casi 4 de cada 100)**. El texto dice "Mándaselo sin decir nada a tu amigo que…".
- Qué tienen igual todos:
  1. Primera frase en **segunda persona** y situación que ya te pasó ("Tu madre te escribe: tenemos que hablar"). Sin saludo, sin explicar.
  2. **Es un cuento con personajes que hablan**, no una explicación: el narrador cuenta y los personajes contestan con su propia voz. Subtítulo de otro color para cada personaje.
  3. Ojos ENORMES y caras de susto en primer plano; un plano cada 1,5–2 s; casi todo del pecho para arriba.
  4. Escala de a poco hasta lo absurdo, con objetos concretos (el celular con la hora, el motor, el cartel con la fecha).
  5. **Vuelta de tuerca a los 2/3** (no era ese auto / no era por eso) y un chiste del principio que vuelve al final.
  6. 75–95 s, pero sin relleno. Cierre: "mándaselo a ese amigo" en pantalla.
- Para nosotros: Maykol con lentes no puede actuar solo; siempre al lado de alguien con ojos grandes que reacciona.
- Buscar temas parecidos en Instagram: `/explore/search/keyword/?q=…` funciona; los "me gusta" salen con fetch('/p/CODIGO/') → og:description.
- **Cómo armar un cuento con varias voces** (040-amigo es el ejemplo): cada personaje se genera aparte (ElevenLabs v4 devuelve el tiempo de cada palabra), guion.json lleva `habla`, `pausas` y `voces`, y `python3 motor/ayuda/voces.py videos/NNN` corta y arma todo. `window.HABLA={A:'#ffb84d',…}` pinta el subtítulo según quién habla. Voces que sirven: narrador Antonio htFfPSZGJwjBv1CL0aMD; amigo Wenatito lPiQ34tgThUsD6wRH544; tú Carlos noaVHWy2woNTVUCZEZEI; mamá Guadalupe 4SvoAvHFF1wAZU7uCg9D. Un cuento de 50 s gasta unos 400 créditos.
- Primer plano: la cabeza va DEBAJO del subtítulo (mirar con la cámara a y≈1,65 cuando el personaje mide 1,75).
- "La camioneta gigante para ir a comprar pan" (608 mil): **contraste de tamaños** (camioneta enorme, bolsita rebotando sola en la caja; estaciona ocupando dos puestos y medio visto desde arriba). Un plano de objeto por cada frase, casi sin diálogo.
- **La vuelta de tuerca estaba a la vista desde el segundo 1** ("llegas de fiesta y no quieres despertar a nadie", 872 mil): todo oscuro, el reloj dice las tres… y era que andaba con lentes de sol: eran las tres de la TARDE y la familia entera lo miraba almorzando. Poner el objeto que explica todo en el primer plano y no nombrarlo.
- Los suyos salen pegados a la fecha (Navidad el 25, Reyes…). Nosotros: Año Nuevo con maleta, vuelta de vacaciones, marzo (permiso de circulación), Fiestas Patrias.

## Lo chileno pega (29 dic, buscando "animacion 3d chile")
- Cuentas chilenas con monos 3D: controlmalo ("el congelador de una casa chilena": abres el helado y son porotos, 60 mil me gusta), tallasenmonitos (68 mil), andaiultravolao (dichos chilenos tomados al pie de la letra: "hagamos una vaca" y sale a buscar una vaca; 6 a 49 mil), pudoser1 ("naces en Valparaíso: así sería tu vida", 31 mil), storys_alpaso ("Chillán contra San Carlos por una longaniza").
- De autos: esposible4k y quepasaen3d ("ese amigo que le puso escape al auto", 79 mil me gusta), mecanoramaa ("este motor no tiene pistones", 138 mil), fisianima ("el de atrás se te pega", 69 mil), autosaldescubierto ("¿quién tiene la culpa?" choque visto desde arriba, 52 mil me gusta y **2.304 comentarios**: la gente discute), copito_garaje (serie de 30 días donde el público elige el arreglo, 1.222 comentarios).
- Para nosotros: dichos chilenos de autos al pie de la letra, objetos de casa chilena, y "¿quién tiene la culpa?" con la regla real de tránsito al final.
- controlmalo (60 mil me gusta, 1.700 enviados): la vida contada como **videojuego**: "MISIÓN: HELADO", "¡OBTIENES… CALDO!", menú de pausa donde alguien apagó el sonido y por eso no suena la fanfarria (chiste que vuelve en el último segundo, sobre negro). Formato para usar con autos: "MISIÓN: encontrar la llave del 10", "¡OBTIENES… UNA DEL 11!".
- Ojo con "¿quién tiene la culpa?": en autosaldescubierto casi todos hacen 2 a 5 mil vistas y uno solo explotó (52 mil me gusta, 2.300 comentarios). Piso bajo, techo alto. Los cuentos de moraoepico y quepasaen3d nunca bajan de 12 mil. **Prioridad: 2 cuentos por cada quiz de tránsito.**
- Revisar que ningún grito o etiqueta dure más que su plano (el "¡CLAC!" de 043 se colaba al plano siguiente).
- **Nombre correcto de la herramienta:** lo que se mete en la chicharra es un DADO, no una llave. En 046 decía "la llave del 10" y se veía un dado: los mecánicos lo corrigen en los comentarios. Antes de poner un nombre en pantalla, mirar qué se está dibujando.
- **Rayas del piso con sentido:** la línea de "ceda" va solo en la pista que ENTRA a la rotonda. Revisar cada raya, flecha y letrero con la pregunta "¿a quién le habla?".
- **Largo (medido el 29 dic, 11 videos de 17 a 22 h):** la gente mira en promedio de 30 a 46 s (002 presión: 17 s), dure 52 u 111 s el video. El mejor chiste antes del segundo 30 y el "mándaselo" antes del 40. Volver a medir con 24 h.

## Receta "animal que se traga una máquina" (30 dic, reel que mandó Pedro: animales.averiados)
- Cuenta con SOLO 5 videos y 1.441 seguidores: perro salchicha que se vuelve tren = 583 mil vistas, 67 mil me gusta y **43 mil enviados (7 de cada 100)**. Es lo más compartido que hemos visto. Los otros: ballena 213 mil, tortuga 83 mil, jirafa 58 mil, vaca 19 mil (en horas).
- Dura 20 a 22 s: (1) pregunta absurda, 3 s; (2) remate con un chiste de una frase; (3) un dato REAL con otro chiste; (4) "pero si se traga cinco X… se convierte en un…"; (5) grito con el juego de palabras (PERROCARRIL); (6) la segunda mitad casi SIN VOZ: solo ruidos escritos gigantes, la boca encima de la cámara, choque; (7) en el choque vuelve algo del principio (la aspiradora que le daba miedo).
- Un solo personaje muy querible: ojos grandes, lengua, cejas; un plano cada 1 a 2 s; colores planos y fondo simple.
- Lo que lo hace compartir es la PALABRA inventada. Primero la palabra, después el video.
- Nosotros: 048 BURRODÓZER. El dato real (el burro no es porfiado, se para a pensar) es también el remate. Antes de elegir animal, mirar que ellos no lo hayan hecho (la vaca de ellos ya es moto).
- Piezas nuevas en motor/piezas/burro.js: Burro (actúa entero: orejas, lengua, dientes, espirales), Burrodozer, Pollito y Humo. Sonidos nuevos: rebuzno, pio.

## Trucos de los skills que mandó Pedro (30 dic; video-shotcraft, Vincent Wei, Apache-2.0, y animate, Emil Kowalski, MIT)
- **Cuadro de impacto (ya en el motor):** `window.IMPACTOS=[[t,x,y]]` en escenas.js. 3 cuadros en negativo congelados con líneas al punto del golpe, y al soltar tiembla. Exactamente 3: con 4 se nota el negativo. Máximo UNO por video, en el golpe más fuerte, y con su ruido en el mismo instante.
- **Acercar a saltos:** mismo centro, sin transición, 1 → 1,6 → 2,6 veces, con un tic en cada salto. Menos de 1,5 por salto parece error. En 3D se hace con cam.fov, no agrandando la imagen.
- **Gancho de tráiler:** los 3 momentos más locos del video, 9 cuadros cada uno y bien distintos, 6 cuadros en negro sin sonido, y recién ahí empieza. Probar en un experimento y comparar cuánta gente se queda los primeros 3 segundos.
- **De a tirones a suave:** mover algo cada 3 cuadros (con pasos grandes, sobre 30 px) y de golpe pasar a fluido: sirve para "motor que no parte… ¡y partió!".
- **Un solo truco de tiempo por toma** (congelar, saltos o tirones, nunca dos), y después de algo muy rápido dejar el cuadro quieto cerca de 1 segundo.
- Nada aparece desde tamaño cero: partir de 0,9 con transparencia, salvo los gritos de historieta.

## Historias en Blender (motor/blender, 051 "Se vende")
- 640 cuadros a 648x1152, 8 muestras: cerca de 2 h 15 min. 12 dibujos por segundo; el montaje (monta.py) agrega zoom, luz de recuerdo, subtítulos y música a 30 fps.
- `use_persistent_data` SIEMPRE en False: con True Blender mezcla piezas entre cuadros (brazos que faltan, cabezas gigantes).
- Revisar todos los cuadros con una comparación contra el anterior y el siguiente antes de montar.
- Receta de la referencia: algo que se repite, vuelta que cambia todo, recuerdo cálido, final con una sola frase.
