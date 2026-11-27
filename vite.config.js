import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import VueRouter from 'unplugin-vue-router/vite'
import { settings } from './src/data/settings.js'
import { experiences } from './src/data/experiences.js'
import { projects } from './src/data/projects.js'
import { posts } from './src/data/posts.js'

const siteUrl = (settings.site_url || 'https://tarmizi.id').replace(/\/+$/, '')

function getAllStaticRoutes() {
  const staticPaths = ['/', '/experiences', '/projects', '/blogs']
  const expPaths = experiences.map((e) => `/experiences/${e.id}`)
  const projPaths = projects.map((p) => `/projects/${p.slug}`)
  const postPaths = posts.map((p) => `/blogs/${p.slug}`)
  return [...staticPaths, ...expPaths, ...projPaths, ...postPaths]
}

export default defineConfig({
  plugins: [
    VueRouter({
      routesFolder: 'src/pages',
      dts: false,
    }),
    vue(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  ssgOptions: {
    script: 'async',
    formatting: 'minify',
    includedRoutes() {
      return getAllStaticRoutes()
    },
    onFinished() {
      const urls = getAllStaticRoutes()
        .map((route) => {
          const loc = `${siteUrl}${route === '/' ? '' : route}`
          const priority = route === '/' ? '1.0' : '0.8'
          return `  <url>\n    <loc>${loc}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`
        })
        .join('\n')

      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
      fs.writeFileSync(path.resolve('dist', 'sitemap.xml'), sitemap, 'utf8')
    },
  },
})
