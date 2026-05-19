import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@vitejs/plugin-react': '@vitejs/plugin-react',
    },
  },
})
