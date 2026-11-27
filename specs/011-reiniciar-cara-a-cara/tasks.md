# Tareas — 011 Reiniciar el cara a cara

## Fase 0
- [x] T1600 Spec y contrato v0.10.0 (`resetFaceOff`, `FACE_OFF_RESET`); tipos y Postman regenerados; rama `feat/011-reiniciar-cara-a-cara`

## Backend
- [x] T1601 [BE] `Room.resetFaceOff`, `GameService.resetFaceOff` y `POST /rounds/current/face-off/reset` (AC-136)

## Frontend
- [x] T1611 [FE] Botón "⟲ Reiniciar cara a cara" en la tarjeta de la ronda con nota de ayuda (AC-135)

## Ajustes (2026-11-27)
- [x] T1602 [BE] El buzzer arranca el temporizador y publica `TIMER_CHANGED` (AC-137); nota en AC-79 de la spec 005 y en `asyncapi.yaml`
- [x] T1623 [QA] JUnit de dominio y aceptación del arranque con el buzzer (AC-137)

- [x] T1603 [BE] Al vencer el primer turno del cara a cara, el temporizador se reinicia y arranca para el rival (AC-138); nota en AC-83 de la spec 005
- [x] T1604 [BE] También al pasar el turno por "Falló" o por una respuesta que no es la #1 (AC-138)
- [x] T1625 [QA] Pruebas del reinicio por fallo y por respuesta (AC-138)
- [x] T1624 [QA] Pruebas de dominio, programación y aceptación del reinicio al vencer (AC-138)

## QA
- [x] T1621 [QA] JUnit de dominio, REST y aceptación; Vitest; Postman (AC-135, AC-136)
- [x] T1622 [QA] `traceability.md`
