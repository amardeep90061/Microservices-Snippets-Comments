import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
  server: {
    // This tells Vite to listen on all public network interfaces
    host: '0.0.0.0', 
    port: 5173, // Keep the port explicit
  }
})
