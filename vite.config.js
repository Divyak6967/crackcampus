import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Respect a PORT assigned by the environment (e.g. the preview harness),
    // falling back to Vite's default for normal local dev.
    port: process.env.PORT ? Number(process.env.PORT) : 5173,
  },
})
