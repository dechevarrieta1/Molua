import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { emailDevPlugin } from './src/server/emailDevPlugin.ts'

export default defineConfig({
  plugins: [tailwindcss(), react(), emailDevPlugin()],
})

