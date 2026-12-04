/**
 * Spec 013 (AC-152…AC-155): contexto de toda la aplicación, sin barra final.
 * Única fuente de verdad: `vite.config.ts` lo usa como `base` y el router, la API, STOMP y los QR
 * lo anteponen. Debe coincidir con `server.servlet.context-path` del backend.
 */
export const BASE_PATH = '/cienMexicanos'
