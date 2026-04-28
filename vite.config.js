import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  build: {
    // Split vendor chunks so React/Framer-Motion/GSAP are cached independently
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-animation': ['framer-motion', 'gsap'],
          'vendor-lenis': ['lenis'],
        }
      }
    },
    // Target modern browsers only — smaller output, no legacy polyfills
    target: 'es2020',
    // Increase inline threshold for tiny assets
    assetsInlineLimit: 8192,
  },
})
