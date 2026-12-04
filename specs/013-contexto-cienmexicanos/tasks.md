# Tareas — 013 Contexto `/cienMexicanos`

## Fase 0
- [x] T1800 Spec y tareas; rama `feat/013-contexto-cienmexicanos`
- [x] T1801 Contrato v0.12.0: `servers` con `/cienMexicanos` (openapi y asyncapi); tipos y Postman regenerados (AC-152)

## Backend
- [x] T1802 [BE] `server.servlet.context-path: /cienMexicanos` (AC-152, AC-156)

## Frontend
- [x] T1803 [FE] `base` de Vite, proxy con prefijo, `basename` del router y favicon (AC-153, AC-154)
- [x] T1804 [FE] Prefijo en el cliente REST y en STOMP (AC-154)
- [x] T1805 [FE] QR y URL de prueba local con el contexto (AC-155)

## QA
- [x] T1810 [QA] JUnit con puerto real (STOMP y aceptación) bajo el contexto; Vitest de las URL de QR; Playwright con rutas bajo el contexto (AC-152…AC-156)

## Despliegue y docs
- [x] T1820 `CLAUDE.md`, `quickstart.md`, `docs/despliegue-aws.md` y README con las URL nuevas
- [ ] T1821 Desplegar en AWS y verificar `http://<IP>/cienMexicanos/`
