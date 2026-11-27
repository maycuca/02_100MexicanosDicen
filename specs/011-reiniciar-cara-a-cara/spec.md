# Spec 011 — Reiniciar el cara a cara

| Campo | Valor |
|---|---|
| Estado | Aprobada para implementar |
| Fecha | 2026-11-27 |
| Depende de | specs 001–010 |
| Contrato | `specs/001-juego-base/contracts/` **v0.10.0** (aditivo) |

## 1. Resumen
Además, el temporizador del turno arranca solo cuando alguien gana el buzzer (AC-137).

Si un jugador designado presiona el buzzer antes de tiempo (por ejemplo, antes de que el presentador termine de leer la pregunta), el presentador puede **reiniciar el cara a cara**: la ronda vuelve a empezar con la misma pregunta y los mismos jugadores designados, sin buzzer ni equipo en turno.

## 2. Historias y criterios de aceptación

### US-40 Reiniciar cara a cara
- **AC-135** En la tarjeta de la ronda, junto a "↻ Cambiar pregunta", hay un botón **"⟲ Reiniciar cara a cara"**. Solo está habilitado en `FACE_OFF`, mientras no se haya revelado ninguna respuesta y cuando alguien ya ganó el buzzer. Si no se puede usar, una nota explica por qué.
- **AC-136** `POST /api/rooms/{code}/rounds/current/face-off/reset` (`X-Presenter-Token`, sin cuerpo) reinicia el cara a cara de la ronda:
  - Borra el ganador del buzzer, el primer equipo y el intento; ningún equipo queda en turno y el temporizador queda detenido y completo.
  - Se conservan la pregunta, los jugadores designados, el número de ronda y el multiplicador.
  - Los designados pueden volver a presionar el buzzer; el primero gana (AC-14).
  - Publica `FACE_OFF_RESET` y el snapshot nuevo, así que la TV vuelve a mostrar "Cara a cara: A contra B" y los celulares habilitan el buzzer.
  - Errores:
    - 401 sin token.
    - 403 con token inválido.
    - 404 si la sala no existe.
    - `409 INVALID_STATE` fuera de `FACE_OFF` o si ya se reveló una respuesta.

### US-41 El buzzer arranca el temporizador (2026-11-27)
- **AC-137** Si la sala tiene temporizador (`turnSeconds > 0`), cuando un jugador designado gana el buzzer el temporizador del turno **arranca solo** (si no estaba corriendo ya) y se publica `TIMER_CHANGED` después de `BUZZ_WON` y `TURN_CHANGED`. Al vencer aplica AC-83 como siempre. Ajusta AC-79 de la spec 005 solo para el buzzer: una respuesta, una X, asignar el control y el vencimiento siguen sin iniciarlo, y el presentador puede pausarlo o restablecerlo con sus botones.
  - Si se reinicia el cara a cara (AC-136), el temporizador vuelve a quedar detenido y completo hasta el siguiente buzzer.

### US-42 Turno nuevo, tiempo nuevo en el cara a cara (2026-11-27)
- **AC-138** Solo en el cara a cara: cuando el turno pasa al rival, el temporizador **se reinicia y arranca solo** con la duración completa para el rival, y se publica `TIMER_CHANGED` con el equipo nuevo después de `TURN_CHANGED`. Aplica a los tres casos en que pasa el turno:
  - Se le acabó el tiempo al primer equipo (AC-98): `TIMER_EXPIRED`, `FACE_OFF_MISS`, `TURN_CHANGED`, `TIMER_CHANGED`.
  - El presentador marcó "Falló" (AC-94): `FACE_OFF_MISS`, `TURN_CHANGED`, `TIMER_CHANGED`.
  - El primer equipo abrió una respuesta que no es la #1 (AC-93): `ANSWER_REVEALED`, `TURN_CHANGED`, `TIMER_CHANGED`.

  Ajusta AC-83 de la spec 005 solo para el cara a cara. Cuando el cara a cara termina (AC-97) y en `PLAYING`/`STEAL` nada cambia: si vence, el temporizador se queda en 0 y el presentador lo controla.

## 3. Fuera de alcance
- Reiniciar después de revelar una respuesta.
- Cambiar a los jugadores designados.
