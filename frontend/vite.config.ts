import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
  build: {
    rollupOptions: {
      output: {
        entryFileNames: 'assets/showroom-[hash].js',
        chunkFileNames: 'assets/showroom-[hash].js',
        assetFileNames: 'assets/showroom-[hash].[ext]',
      },
    },
  },
})
