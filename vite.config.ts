import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// The live address, for search engines and link previews. Netlify provides URL.
const site = (process.env.VITE_SITE_URL ?? process.env.URL ?? 'http://localhost:5173').replace(/\/$/, '')
process.env.VITE_SITE_URL = site

/** Writes robots.txt and sitemap.xml with the live address when the site is built. */
const searchFiles = (): Plugin => ({
  name: 'search-files',
  apply: 'build',
  generateBundle() {
    const pages = ['/', '/privacy.html'].map((path) => `  <url><loc>${site}${path}</loc></url>`).join('\n')
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nDisallow: /api/\n\nSitemap: ${site}/sitemap.xml\n` })
    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages}\n</urlset>\n`,
    })
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), searchFiles()],
})
