import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Vite configuration for React + Tailwind-driven portfolio
export default defineConfig({
  plugins: [
    react(), // Enables React fast refresh and JSX support
    tailwindcss(), // Injects Tailwind CSS v4 into the Vite build pipeline
  ],
  server: {
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
})
