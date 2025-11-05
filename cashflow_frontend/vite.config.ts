// vite.config.ts - ПРАВИЛЬНЫЙ ВАРИАНТ

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8081',
        changeOrigin: true,
        ws: true,
        // Опции rewrite здесь НЕТ
      },
            '/cashflow-images': {
        target: 'http://localhost:9000', // Адрес MinIO
        changeOrigin: true,
            },
    },
  },
})