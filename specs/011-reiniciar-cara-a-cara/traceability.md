# Trazabilidad — 011 Reiniciar el cara a cara (T1622)

Matriz `AC → prueba(s) → nivel → estado`. Contrato de referencia: `specs/001-juego-base/contracts/` **v0.10.0**.

**Última verificación (2026-11-27):**

| Suite | Resultado |
|---|---|
| `./mvnw verify` | en verde (240 pruebas) |
| `./mvnw verify -Pacceptance` | 221/221 |
| Vitest | 154/154 |
| Postman CLI | 132 peticiones, 231 aserciones, 0 fallos |
| Playwright `turns.spec.ts` | 4 pasan, 4 omitidas a propósito |

| AC | Prueba(s) | Nivel | Estado |
|---|---|---|---|
| AC-135 | Vitest `presenter.test.tsx` `spec 011 AC-135 · AC-136 …` (habilitado tras el buzzer, deshabilitado con nota sin buzzer) y `spec 011 AC-135 fuera del cara a cara …` · e2e `turns.spec.ts` (deshabilitado sin buzzer; reiniciar tras el buzzer) | Unit · E2E | ✅ |
| AC-136 | `ResetFaceOffTest` (dominio: reinicio, mismo buzz otra vez, errores) · `RestApiTest.resetFaceOff` (200/401/403/404/409) · `ResetFaceOffAcceptanceTest` (FACE_OFF_RESET por STOMP, volver a presionar, 401/403/409) · e2e `turns.spec.ts` (misma pregunta en la TV, buzzer habilitado otra vez) · Postman carpeta "14 spec 011" | Unit · API · E2E · Contrato | ✅ |
| AC-137 | `TurnRulesTest.buzzSetsTurn` (TIMER_CHANGED, vencimiento = buzz + turnSeconds) · `RoomRulesTest.firstBuzzWins` · `TurnRulesTest.neverStartsByItself` (revelar, X y control no lo arrancan) · `RoomTurnTimerTest.onlyStartSchedules` (el buzz agenda el vencimiento) · `StompIntegrationTest.lobbyAndBuzz` · `TurnTimerAcceptanceTest.deadlineFollowsActiveTeam` · `ResetFaceOffAcceptanceTest` (corre tras el buzz, detenido tras reiniciar) · e2e `turns.spec.ts` (la TV cuenta tras el buzzer) | Unit · Integración · E2E | ✅ |
| AC-138 | `TurnRulesTest.autoStrikeFaceOff` (vencimiento) · `TurnRulesTest.faceOffStrike` y `faceOffMissAlternates` ("Falló") · `TurnRulesTest.faceOffAlternates` y `RoomRulesTest.faceOffRevealAndStrike` (respuesta que no es la #1) · `TurnRulesTest.turnChangeRestartsTimerInFaceOff` (tiempo completo aunque estuviera detenido) · `TurnRulesTest.turnChangeKeepsTimerOutsideFaceOff` (el robo no lo toca) · `TurnRulesTest.secondFaceOffExpiryEnds` · `RoomTurnTimerTest.expiresAndAutoStrikes` · `TurnTimerAcceptanceTest.expiryInFaceOffStrikesAndPassesTurn` · e2e `turns.spec.ts` (corre tras "Falló Rojo") | Unit · Integración · Aceptación · E2E | ✅ |
