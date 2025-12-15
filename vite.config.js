import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],

  // 🔥 Configuration du PROXY : Redirige les appels /api vers votre service Spring
  server: {
    proxy: {
      // Si le code React appelle /api/reservations, Vite l'envoie à http://localhost:8082/reservations
      '/api': {
        target: 'http://localhost:8082', // 🎯 VOTRE reservation-service
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''), // Retire le préfixe /api
      },
    },
  },
});