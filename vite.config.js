import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/Hana--Meriam/', // Make sure this matches your GitHub repo name EXACTLY
})
