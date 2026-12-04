# Spec 013 — Contexto `/cienMexicanos` para toda la aplicación

| Campo | Valor |
|---|---|
| Estado | Implementada |
| Fecha | 2026-12-04 |
| Depende de | specs 001–012 (en especial 009) |
| Contrato | `specs/001-juego-base/contracts/` **v0.12.0** (solo cambian `servers`; las rutas relativas no cambian) |

## 1. Resumen
Toda la aplicación (frontend, REST, STOMP y actuator) se sirve bajo el contexto **`/cienMexicanos`**, en todos los entornos (desarrollo, pruebas y AWS). En producción el juego queda en `http://<IP pública>/cienMexicanos/`.

## 2. Historias y criterios de aceptación

### US-44 Un solo contexto para todo
- **AC-152** El backend usa `server.servlet.context-path: /cienMexicanos`: la API vive en `/cienMexicanos/api/**`, STOMP en `/cienMexicanos/ws` y el actuator en `/cienMexicanos/actuator/**`.
- **AC-153** El frontend se compila con `base: '/cienMexicanos/'`: los assets, la fuente y el favicon se piden bajo `/cienMexicanos/`, y el router usa `basename: '/cienMexicanos'`.
- **AC-154** El cliente REST y el cliente STOMP anteponen el contexto a todas sus rutas; el dev server de Vite (:5173) sirve en `/cienMexicanos/` y hace proxy de `/cienMexicanos/api`, `/cienMexicanos/actuator` y `/cienMexicanos/ws`.
- **AC-155** Los QR de presentador y jugadores (y las URL de «Prueba local») incluyen el contexto: `http://<IP>:<puerto>/cienMexicanos/host/{code}?claim=…` y `…/cienMexicanos/join/{code}`.
- **AC-156** Abrir directamente (QR o recarga) `/cienMexicanos/screen/{code}`, `/host/{code}`, `/join/{code}`, `/play/{code}` o `/gracias` devuelve `index.html` (AC-124 bajo el nuevo contexto).

## 3. Fuera de alcance
- Redirigir `http://<IP>/` a `/cienMexicanos/`: fuera del contexto el servidor responde 404.
- Hacer configurable el contexto por variable de entorno.
- La ruta distingue mayúsculas: `/cienmexicanos` no existe.
