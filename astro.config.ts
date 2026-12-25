import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://danroc.dev',
  // The default drops the space between a line break and a link.
  compressHTML: true,
  server: { port: 3000 },
  // Without strictPort, a busy port 3000 moves the dev server to another port.
  vite: { plugins: [tailwindcss()], server: { strictPort: true } },
})
