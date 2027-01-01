import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    fs: {
      deny: ['**/.private/**', '**/.taste-skill/**', '**/.env*', '**/.git/**', '**/*.{crt,pem}'],
    },
  },
})
