import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    // обход CORS: запросы к веб-сервису и к S3 (MinIO) идут через прокси
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
      '/image': {
        target: 'http://localhost:9000',
        changeOrigin: true,
      },
    },
  },
})
