import { copyFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves files, not routes, so each page gets its own copy of index.html.
const pagesForGitHub = {
  name: 'pages-for-github',
  apply: 'build',
  closeBundle() {
    for (const page of ['shop', 'about', '404']) copyFileSync('dist/index.html', `dist/${page}.html`)
  },
}

export default defineConfig({
  base: '/petite-abbys-bakery/',
  plugins: [react(), tailwindcss(), pagesForGitHub],
})
