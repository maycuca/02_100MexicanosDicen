import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
// Spec 013 (AC-152, AC-153): toda la aplicación vive bajo este contexto.
import { BASE_PATH as BASE } from './src/shared/config/basePath.ts'

const BACKEND = process.env.BACKEND_URL ?? 'http://localhost:8080'

// plan.md §1: los celulares solo hablan con :5173; Vite hace proxy al backend.
export default defineConfig({
  base: `${BASE}/`,
  plugins: [react()],
  server: {
    host: true, // expone el dev server en la LAN
    port: 5173,
    strictPort: true,
    proxy: {
      // AC-154: con `base` las claves llevan el contexto; el backend ya lo espera, sin rewrite.
      [`${BASE}/api`]: { target: BACKEND, changeOrigin: true },
      [`${BASE}/actuator`]: { target: BACKEND, changeOrigin: true },
      [`${BASE}/ws`]: { target: BACKEND, ws: true, changeOrigin: true },
    },
  },
})
