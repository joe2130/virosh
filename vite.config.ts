import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { SITE_URL, notFoundSeo, seo } from './src/data/seo.ts'

const root = fileURLToPath(new URL('.', import.meta.url))
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/**
 * Writes one HTML file per route with its own title, description, canonical and
 * social tags, so crawlers that do not run JavaScript get the right metadata.
 * Also emits sitemap.xml and 404.html.
 */
function routeHtml(): Plugin {
  return {
    name: 'virosh-route-html',
    apply: 'build',
    async closeBundle() {
      const dist = resolve(root, 'dist')
      const template = await readFile(resolve(dist, 'index.html'), 'utf8')
      const render = (title: string, description: string, url: string) =>
        template
          .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
          .replace(/(<meta (?:name|property)="(?:og:|twitter:)title" content=")[^"]*/g, `$1${esc(title)}`)
          .replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*/g, `$1${esc(description)}`)
          .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
          .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)

      for (const [path, { title, description }] of Object.entries(seo)) {
        const dir = resolve(dist, `.${path}`)
        await mkdir(dir, { recursive: true })
        await writeFile(resolve(dir, 'index.html'), render(title, description, SITE_URL + path))
      }
      const missing = render(notFoundSeo.title, notFoundSeo.description, `${SITE_URL}/`)
        .replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex" />')
      await writeFile(resolve(dist, '404.html'), missing)

      const urls = Object.keys(seo).map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join('\n')
      await writeFile(
        resolve(dist, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      )
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), routeHtml()],
  resolve: { alias: { '@': resolve(root, 'src') } },
})
