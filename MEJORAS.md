# Mejoras de @pordentroesasi
La tarea diaria de investigación (3 horas) lee esto primero, hace lo de "Pendiente" y lo mueve.

## Hecho
- 29 dic 2026: cámara viva y estela en 2D, medidor, etiquetas que no se salen, motor de 4 cilindros, 25 sonidos reales, herramientas para exagerar (caritas, aplastar y estirar, gritos, polvo, pedazos), Maykol con 32 movimientos, 325 modelos.
- 29 dic 2026: estudiados cuadro a cuadro los reels de frenos, castor, excavadora con tacones y motivación. Recetas en GUIA.md.

- 29 dic 2026: bocas que se mueven con la voz, estela en 3D, limpiaparabrisas modelado y funcionando, dos guiones en guiones/.

- 29 dic 2026: freno, diferencial, bomba de pozo, grúa con electroimán, casas, vecino, autos de colores, cielo de día/tarde/noche, taller, teatro; 16 sonidos de dibujo animado propios; se sacó el grano; estudiadas 5 cuentas (unos 140 reels) y 9 reels cuadro a cuadro.
- Videos de práctica terminados y programados: 032 tostadora (31 dic 13:20), 033 vecino (1 ene 13:20), 034 limpiaparabrisas (1 ene 19:00), 035 intermitente (2 ene 13:20). La tarea diaria debe descontarlos de los 3 del día.

- 29 dic 2026 (tarde, 3 h más): encontradas cuentas NUEVAS con 3D igual al nuestro que pasan de 25 mil a 3 millones por video (moraoepico, quepasaen3d, animado.y.decidido). La diferencia es la historia: cuento en segunda persona, personajes que hablan, vuelta de tuerca. Receta en GUIA.md.
- Cuentos con varias voces: `motor/ayuda/voces.py`, subtítulo de color por personaje (`window.HABLA`). Decorados para reusar en `motor/piezas/decorados.js`: Cabina, Calle, Sala (taller o planta), Ruidito (bichito morado).
- Calendario ya puesto (descontar de los 3 del día):
  - 31 dic: 042 ruidito 10:00, tostadora 13:20, 044 maleta 18:00
  - 1 ene: 038 calentado 10:30, (13:20 LIBRE: 033 vecino salió el 29 dic, llenar con uno nuevo), 034 limpiaparabrisas 19:00
  - 2 ene: 037 playa 10:30, 035 intermitente 13:20, 036 bocina 19:00
  - 3 ene: mar o cielo 10:30, 039 copiloto 13:20, 041 revisión 19:00
  - 4 ene: 043 diez lucas 10:30, estrellas 13:20, estrella de mar 19:00
  - 5 ene: 045 rotonda 10:30, 046 misión 13:20, 047 wankel 19:00
  (Los que no aparezcan en la lista quedaron sin dibujar o sin revisar: terminarlos y programarlos a esa hora.)
  (Mirar `vidiq_social_post_list` con estado scheduled: esa lista manda.)

## TikTok (Pedro aceptó el 29 dic 2026: público, con comentarios, reglas de música)
- Cada video nuevo va a los DOS: Instagram y TikTok, a la misma hora, en la misma publicación de vidIQ. Destino TikTok: platformAccountId `_000J8_n0chxJPiHRYesZ1oN1GTvzGGhbo-Q`, privacyLevel PUBLIC_TO_EVERYONE, allowComment true, musicUsageConfirmed true, isAiGenerated true.
- Si más adelante él cambia algo de esto, manda lo último que diga.
- Atrasados programados solo en TikTok hasta el 6 ene (15:00 y 21:00). No repetirlos.
- Ya estaban antes: excavadora, presión de aceite, aire acondicionado, retro, turbo, caja automática, Maykol BM.

## Presupuesto de voz
Quedan unos 14.900 créditos de ElevenLabs hasta el 28 de enero: como máximo 500 por día. Un cuento gasta unos 400. Mezcla diaria: 1 cuento con voces + 1 corto SIN voz (8 a 11 s, frase fija arriba, solo ruidos: ejemplos 039 y 043) + 1 más si alcanza.

## Probando (medir en la cuenta)
- Cuento con varias voces (040 a 044) contra explicación con un narrador. Mirar sobre todo ENVIADOS por cada 100 vistas.
- Corto sin voz (039, 043) contra los de 45 s.
- Dato real + escalera exagerada (primer video: tostadora).
- Inventado con un palo con chiste que vuelve y medidor (primer video: limpiaparabrisas).
- Voz Nestor en un chistoso.
- Sonidos reales: falta que Pedro diga si están bien de volumen.

## Pendiente
1. (medido, no insistir) Velocidad del 3D: 0,9 a 1 s por cuadro. El acabado final se lleva dos tercios; las mallas casi nada. SS 1,1 en vez de 1,35 ahorra solo 13 % y empeora las líneas; sin sombra 8 %; sin desenfoque 12 %. La única forma de ir más rápido es dibujar menos segundos y no poner dos videos a la vez. `motor/ayuda/perfil3d.py` mide.
2. Modelar: turbo cortado, refrigerador cortado, calefont, lavadora por dentro.
3. Bajar explosiones y humo dibujados (cgheven.com: 118 gratis CC0 sin cuenta, pero casi nada de humo ni explosión de dibujo).
4. Pack de MorphonautAudio en itch.io: cuesta 2 dólares, descartado; ya hay propios.
5. Seguir qué publican: fisicaescondida (chistoso con dato), beltrix.ai (inventos), todoyaentendi, animadosiaco, camiloclip_, explicado3d (portugués).

## Descartado
- Descargar modelos con cuenta o pago. vidIQ para mirar videos: sin créditos hasta el 29 ene 2027.
- kenney.nl directo: bloqueado, se baja desde OpenGameArt.

## Fallas conocidas
- videos/007-turbo ya no se vuelve a dibujar con el motor actual (el video publicado está bien). Arreglar solo si hay que rehacerlo.
