import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  plugins: [
    tailwindcss(),
  ], server: {
    port: 5173,
    proxy: {
      "/api": { target: "https://amusing-endurance-production.up.railway.app", changeOrigin: true },
      "/health": { target: "https://amusing-endurance-production.up.railway.app", changeOrigin: true },
      "/socket.io": { target: "https://amusing-endurance-production.up.railway.app", ws: true, changeOrigin: true },
    },
  },
})