import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/Riya/'   // 👈 yaha apne repo ka naam daalna hoga
})