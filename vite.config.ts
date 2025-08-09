import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// @ts-ignore
import tailwindcss from "@tailwindcss/vite"
import path from "path"

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    port: 5173,
    proxy: {
      "/api": { target: "https://amusing-endurance-production.up.railway.app", changeOrigin: true },
      "/health": { target: "https://amusing-endurance-production.up.railway.app", changeOrigin: true },
      "/socket.io": { target: "https://amusing-endurance-production.up.railway.app", ws: true, changeOrigin: true },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})