import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      // Yeh waiter ke liye ek notice hai:
      // "Agar koi order '/api' se shuru ho,
      // to use seedha http://localhost:8000 (kitchen) par le jaana."
      '/api': 'http://localhost:8000'
    }
  }
})
