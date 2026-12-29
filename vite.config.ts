import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The live address, for the preview image when the link is shared. Netlify provides URL.
process.env.VITE_SITE_URL ??= process.env.URL ?? 'http://localhost:5173'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
