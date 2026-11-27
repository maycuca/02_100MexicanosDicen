# Trazabilidad — 012 Estilo de videojuego y paleta cálida (T1721)

Matriz `AC → prueba(s) → nivel → estado`. Contrato de referencia: `specs/001-juego-base/contracts/` **v0.11.0** (desde US-45).

**Última verificación (2026-11-27):**

| Suite | Resultado |
|---|---|
| `npm run typecheck` · `npm run lint` | sin errores |
| `./mvnw verify` | en verde (con `RestApiTest.theme`) |
| Vitest | 178/178 |
| Postman CLI | 134 peticiones, 235 aserciones, 0 fallos |
| Playwright | 39 pasan, 16 omitidas a propósito, 1 falla previa ajena a esta spec (`title.spec.ts` AC-59) |
| `npm run build` | incluye `baloo-2-*.woff2` en `dist/assets` |

| AC | Prueba(s) | Nivel | Estado |
|---|---|---|---|
| AC-139 | Vitest `palette.test.ts` (tokens de `:root`, `theme-color` y ningún morado en `theme.css`, `index.html`, favicon, `TitleBackdrop.tsx`, `Confetti.tsx` y `Board.tsx`) | Unit | ✅ |
| AC-140 | Vitest `palette.test.ts` (contraste ≥ 4.5:1 de texto, arena y dorado sobre fondo y superficies; tinta sobre naranja y dorado) | Unit | ✅ |
| AC-141 | Revisión visual (capturas: buzzer, botones del presentador) · e2e existentes hacen clic en todos los botones y el buzzer (pulso sin transform, elemento estable) | E2E · Manual | ✅ |
| AC-142 | Vitest `palette.test.ts` (import de `@fontsource-variable/baloo-2`, sin CDN) · `npm run build` empaqueta la fuente | Unit · Build | ✅ |
| AC-143 | Revisión visual (TV 1920×1080: fichas, marcador y pozo; presentador en Pixel 7) | Manual | ✅ |
| AC-144 | e2e `title.spec.ts` AC-60 (`prefers-reduced-motion` sin animaciones) · animaciones nuevas solo en `prefers-reduced-motion: no-preference` | E2E | ✅ |
| AC-145 | Suites Vitest y e2e sin cambios de textos ni selectores · e2e `title.spec.ts` AC-60 (360 px sin scroll horizontal) · el tablero de la TV mide 1080 px de alto | Unit · E2E · Manual | ✅ |
| AC-146 | Vitest `title.test.tsx` `spec 012 AC-146 selector «Tema» …` (por defecto Noche de cempasúchil, ←/→ recorren los cinco, vista previa en `data-theme` y `theme-color`, se guarda) · `AC-57 / AC-58 el siguiente EMPEZAR …` (envía `theme`) · `palette.test.ts` (cinco temas, `theme-color` = fondo de cada tema) | Unit | ✅ |
| AC-147 | JUnit `RestApiTest.theme` (CEMPASUCHIL por defecto, cada tema en `RoomState` y `PresenterRoomState`, desconocido → 400) · Postman «createRoom con tema OSCURO», «tema desconocido → 400» y forma `theme` en cada estado | API · Contrato | ✅ |
| AC-148 | Vitest `presenter.test.tsx` `spec 012 AC-148 …` (el presentador aplica el tema del estado) · revisión con Playwright: con «Modo oscuro» en AJUSTES, la TV, el presentador, la página para unirse y los jugadores tienen `data-theme="oscuro"` | Unit · Manual | ✅ |
| AC-149 | Vitest `palette.test.ts` (sin morados en ningún tema; contraste ≥ 4.5:1 de texto, apagado y oro sobre fondo y superficies, y de tinta sobre acento y dorado de relleno, en los cinco temas; texto claro sobre azul talavera) | Unit | ✅ |
| AC-150 | e2e `title.spec.ts` `spec 012 AC-150 AJUSTES cabe sin scroll a …` (1920×1080, 1366×768, 1280×720, 390×844, 375×667 y 844×390: sin scroll vertical ni horizontal, «Volver» y «Tema» visibles) | E2E | ✅ |
| AC-151 | Vitest `presenter.test.tsx` `spec 012 AC-151 …` (texto visible «Las Gorditas · pasa el turno» sin «Falló»; nombre accesible «Falló …») · las pruebas de AC-86/AC-102 y las e2e siguen encontrando el botón por su nombre accesible | Unit · E2E | ✅ |
