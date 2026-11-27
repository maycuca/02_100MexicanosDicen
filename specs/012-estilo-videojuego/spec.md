# Spec 012 — Estilo de videojuego y paleta cálida

| Campo | Valor |
|---|---|
| Estado | Aprobada para implementar |
| Fecha | 2026-11-27 |
| Depende de | specs 001–011 |
| Contrato | sin cambios (solo visual) |

## 1. Resumen
Toda la app (TV, título, AJUSTES, pantalla de QR, presentador, jugador, prueba local, gracias y resultados) cambia el morado por una paleta cálida, **«Mercado de día»**, un tema claro (2026-11-27: se probaron «Atardecer de feria», «Noche de cempasúchil» y «Terracota y talavera»), y adopta un estilo **cartoon de concurso**: botones gruesos en 3D que se hunden al tocarlos, contornos gruesos, tipografía redonda y gruesa, fichas que se voltean y animaciones con rebote.

Es un cambio solo visual: no cambian textos, roles, nombres accesibles, contrato ni reglas del juego.

## 2. Historias y criterios de aceptación

### US-43 Paleta cálida
- **AC-139** No queda ningún morado en la app. Tokens del tema «Mercado de día» (los de los otros temas, en US-45):

  | Token | Color |
  |---|---|
  | `--cm-bg` | `#fff4e0` crema |
  | `--cm-surface` | `#ffffff` blanco |
  | `--cm-surface-2` | `#ffe3b8` durazno |
  | `--cm-ink` | `#3a1c0c` café oscuro (contornos, sombras 3D) |
  | `--cm-text` | `#3a1c0c` café oscuro |
  | `--cm-muted` | `#74472a` café claro |
  | `--cm-accent` | `#ff6b1a` naranja |
  | `--cm-gold` | `#915200` oro oscuro (texto) |
  | `--cm-gold-fill` | `#ffc93c` dorado de relleno (fichas reveladas, insignias) |
  | `--cm-team-a` | `#d62839` |
  | `--cm-team-b` | `#12867a` |

  Con este tema, `theme-color` es `#fff4e0` y `color-scheme` es `light`.
- **AC-140** Contraste WCAG AA: el texto (`--cm-text`, `--cm-muted` y `--cm-gold`) sobre `--cm-bg`, `--cm-surface` y `--cm-surface-2` tiene una razón ≥ 4.5:1. El texto oscuro (`--cm-ink`) sobre los botones naranja y el dorado de relleno, y el oro oscuro como texto, también tienen ≥ 4.5:1.

### US-44 Estilo cartoon de concurso
- **AC-141** Los botones (`.btn`) tienen contorno grueso y sombra inferior sólida, y se hunden al presionarlos. El buzzer del jugador es un botón redondo grande con contorno, brillo y pulso.
- **AC-142** La fuente de títulos, marcadores, la pregunta, el buzzer y el temporizador es redonda y gruesa (**Baloo 2**, licencia OFL). Va incluida en la app, sin CDN (constitución §IV).
- **AC-143** Las tarjetas, el marcador y las respuestas tienen contorno grueso, esquinas redondeadas y sombra sólida. En la TV, las respuestas son fichas que se voltean al revelarse.
- **AC-144** Hay animaciones de rebote al revelar una respuesta y cuando el turno es del jugador. Con `prefers-reduced-motion` no hay animaciones (como AC-60).
- **AC-145** No cambian los textos, los roles ni los nombres accesibles. A 320 px de ancho no hay scroll horizontal en el celular.

### US-45 Elegir el tema (2026-11-27)
- **AC-146** En AJUSTES (pantalla de título) hay un selector **«Tema»** con cinco opciones:
  1. Noche de cempasúchil (`CEMPASUCHIL`). **Es el tema por defecto.**
  2. Atardecer de feria (`FERIA`).
  3. Terracota y talavera (`TALAVERA`).
  4. Mercado de día (`MERCADO`), el único claro.
  5. Modo oscuro (`OSCURO`): negro total para pantallas OLED.

  Se recuerda en el navegador junto con los demás ajustes. La pantalla de título lo aplica al instante como vista previa.
- **AC-147** Contrato v0.11.0 (aditivo):
  - `CreateRoomRequest.theme` es un `Theme` opcional; por defecto `CEMPASUCHIL`.
  - `RoomState.theme` es obligatorio y también lo trae `PresenterRoomState`.
  - Un valor desconocido responde 400.
  - La revancha conserva el tema de la sala.
- **AC-148** La TV, el presentador, los jugadores y la página para unirse aplican el tema de la sala (`data-theme` en `<html>` y `theme-color`). Todos ven el mismo tema.
- **AC-149** Cada tema cumple el contraste de AC-140 y ninguno usa morado (AC-139).

Los tokens de cada tema viven en `theme.css`, en `:root[data-theme='…']`; `:root` sin atributo usa el tema por defecto. La tabla de AC-139 describe «Mercado de día»; los demás temas:

| Token | Cempasúchil | Feria | Talavera | Oscuro |
|---|---|---|---|---|
| `--cm-bg` | `#2d0b1e` | `#2b1410` | `#2e140c` | `#000000` |
| `--cm-surface` | `#4e1230` | `#4a2216` | `#5a2615` | `#141414` |
| `--cm-surface-2` | `#6e1c42` | `#6b3420` | `#7a361f` | `#242424` |
| `--cm-text` | `#fff1e6` | `#fff4e0` | `#fbf1e3` | `#f2f2f2` |
| `--cm-muted` | `#f2cbd6` | `#e6c9a8` | `#f0d5bb` | `#b8b8b8` |
| `--cm-accent` | `#ff9f1c` | `#ff7a1a` | `#f2b134` | `#ff8a3d` |
| `--cm-gold` | `#ffd23f` | `#ffc93c` | `#ffd166` | `#ffcc4d` |
| `--cm-team-a` | `#ff4d4d` | `#e63946` | `#e63946` | `#ef4444` |
| `--cm-team-b` | `#2ec4b6` | `#2ec4b6` | `#2b9d8f` | `#2ec4b6` |

### US-46 Ajustes finales (2026-11-27)
- **AC-150** El modal de AJUSTES cabe completo, sin scroll, en estas pantallas:
  - 1920×1080, 1366×768 y 1280×720.
  - Celulares en vertical (390×844 y 375×667) y en horizontal (844×390).

  En pantallas anchas (≥ 760 px), las opciones van en dos columnas. En pantallas bajas (≤ 760 px de alto) o angostas (≤ 560 px), la explicación de cada opción solo se ve con lector de pantalla (sigue en `aria-describedby`) y se ocultan las teclas de ayuda.
- **AC-151** En el cara a cara, el botón de abajo del presentador ya no muestra la palabra «Falló»:
  - Primer intento: «<equipo> · pasa el turno».
  - Segundo intento: «<equipo> · termina el cara a cara».
  - Sin equipo en turno: «Sin equipo en turno».

  Su nombre accesible conserva «Falló …» (`aria-label`), que contiene el texto visible (WCAG 2.5.3). Ajusta AC-86 (spec 005) y AC-102 (spec 006) solo en el texto visible.
