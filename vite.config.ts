import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { emailDevPlugin } from './src/server/emailDevPlugin.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react(), emailDevPlugin()],
})

