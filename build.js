// Builds each page into a plain script, so dist/index.html also opens by double-click
import { build } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, writeFileSync } from 'node:fs'

const pages = ['index', 'doctor-portal', 'hospital-portal']

for (const [i, page] of pages.entries()) {
  await build({
    configFile: false,
    base: './',
    plugins: [react()],
    build: {
      emptyOutDir: i === 0,
      copyPublicDir: i === 0,
      modulePreload: false,
      chunkSizeWarningLimit: 3000,
      rolldownOptions: { input: `${page}.html`, output: { format: 'iife' } },
    },
  })
  const file = `dist/${page}.html`
  const html = readFileSync(file, 'utf8')
  const tag = html.match(/<script type="module" crossorigin src="([^"]+)"><\/script>/)
  if (!tag) throw new Error('script tag not found in ' + file)
  writeFileSync(file, html
    .replace(tag[0], '')
    .replace(/<link rel="stylesheet" crossorigin /g, '<link rel="stylesheet" ')
    .replace('</body>', () => `  <script src="${tag[1]}"></script>\n  </body>`))
}
