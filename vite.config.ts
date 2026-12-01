import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { receiptCategoriesPwa } from './scripts/pwa.ts'

export default defineConfig(({ mode }) => ({
  base: mode === 'pages' ? '/receipt_categories_frontend/' : '/',
  build: {
    outDir: mode === 'pages' ? 'dist-pages' : 'dist',
  },
  plugins: [react(), mode === 'pages' && receiptCategoriesPwa()],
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
}))
