import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { projects } from './src/data/projects.ts'

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Adds the canonical and social tags that need an absolute URL. */
function absoluteUrls(siteUrl: string): Plugin {
  return {
    name: 'absolute-urls',
    transformIndexHtml() {
      if (!siteUrl) return []
      const image = `${siteUrl}/og-image.jpg`
      return [
        { tag: 'link', attrs: { rel: 'canonical', href: `${siteUrl}/` } },
        { tag: 'meta', attrs: { property: 'og:url', content: `${siteUrl}/` } },
        { tag: 'meta', attrs: { property: 'og:image', content: image } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: image } },
      ]
    },
  }
}

/**
 * Writes a real HTML file for each case study, so direct links work on any
 * static host and each page has its own title and description.
 */
function projectPages(siteUrl: string): Plugin {
  let outDir = 'dist'
  return {
    name: 'project-pages',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    closeBundle() {
      const home = readFileSync(join(outDir, 'index.html'), 'utf8')
      writeFileSync(join(outDir, '404.html'), home)
      for (const project of projects) {
        const title = escapeHtml(`${project.shortTitle} case study | Chikondi Chambamba`)
        const summary = escapeHtml(project.summary)
        let page = home
          .replace(/<title>.*?<\/title>/s, `<title>${title}</title>`)
          .replace(/(<meta name="description" content=")[^"]*/, `$1${summary}`)
          .replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`)
          .replace(/(<meta property="og:description" content=")[^"]*/, `$1${summary}`)
        if (siteUrl) {
          const url = `${siteUrl}/projects/${project.slug}/`
          page = page
            .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
            .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
        }
        const dir = join(outDir, 'projects', project.slug)
        mkdirSync(dir, { recursive: true })
        writeFileSync(join(dir, 'index.html'), page)
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = (env.VITE_SITE_URL ?? '').replace(/\/$/, '')
  return {
    // The folder the site is served from, e.g. /repo-name/ on GitHub Pages.
    base: env.BASE_PATH || '/',
    plugins: [react(), tailwindcss(), absoluteUrls(siteUrl), projectPages(siteUrl)],
  }
})
