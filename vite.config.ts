import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Pa\'la Vaca',
        short_name: 'Pa\'la Vaca',
        description: 'Sistema integral de gestión ganadera',
        lang: 'es-MX',
        theme_color: '#24452F',
        background_color: '#F7F8F4',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        icons: [
          {
            src: '/icons/logopalavak%20x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: '/icons/logopalavakx512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      },
      workbox: {
        navigateFallback: '/index.html'
      },
      devOptions: {
        enabled: true,
        type: 'module',
        navigateFallbackAllowlist: [
          /^\/(?!@vite\/|@id\/|@fs\/|src\/|node_modules\/).*/
        ]
      },
    })
  ],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
})
