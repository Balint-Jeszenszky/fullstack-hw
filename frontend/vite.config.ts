import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        quietDeps: true,
      },
    },
  },
  server: {
    proxy: {
      '/sensor-readings': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
})
