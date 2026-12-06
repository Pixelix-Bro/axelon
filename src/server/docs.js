// Docs content: Markdown files in src/content/docs, rendered on the server (pages are pre-rendered: render "ssg").
// Order and grouping of the sidebar live here; titles and descriptions come from each file's front matter.
import { readFileSync, statSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { renderMarkdown, parseFrontmatter } from './markdown.js'
import { DEFAULT_LOCALE, localeHref } from '../locales.js'

export const NAV = [
  { title: { uz: 'Boshlash', en: 'Getting started', ru: 'Начало работы' }, icon: 'rocket', pages: ['', 'why-axelon', 'installation', 'project-structure', 'tutorial', 'tutorial-blog', 'faq'] },
  { title: { uz: 'Axelon sintaksisi', en: 'Axelon syntax', ru: 'Синтаксис Axelon' }, icon: 'code', pages: ['syntax/anatomy', 'syntax/interpolation', 'syntax/expressions', 'syntax/attributes', 'syntax/class-style', 'syntax/events', 'syntax/conditionals', 'syntax/loops', 'syntax/bindings', 'syntax/refs', 'syntax/await', 'syntax/raw-html', 'syntax/whitespace', 'syntax/config', 'syntax/svg', 'syntax/cheatsheet'] },
  { title: { uz: 'Komponentlar', en: 'Components', ru: 'Компоненты' }, icon: 'blocks', pages: ['components/basics', 'components/props', 'components/events', 'components/slots', 'components/lifecycle', 'components/context', 'components/attrs', 'components/composables', 'components/builtins', 'components/patterns'] },
  { title: { uz: 'Reaktivlik', en: 'Reactivity', ru: 'Реактивность' }, icon: 'bolt', pages: ['reactivity/state', 'reactivity/computed', 'reactivity/effects', 'reactivity/watch', 'reactivity/resource', 'reactivity/stores', 'reactivity/advanced'] },
  { title: { uz: 'Marshrutlash', en: 'Routing', ru: 'Маршрутизация' }, icon: 'route', pages: ['routing/pages', 'routing/dynamic', 'routing/layouts', 'routing/groups', 'routing/navigation', 'routing/prefetch', 'routing/errors', 'routing/redirects', 'routing/i18n'] },
  { title: { uz: "Ma'lumotlar", en: 'Data', ru: 'Данные' }, icon: 'database', pages: ['data/load', 'data/api-routes', 'data/validation', 'data/forms', 'data/uploads', 'data/pulse', 'data/pulse-advanced', 'data/caching', 'data/env'] },
  { title: { uz: 'Rendering', en: 'Rendering', ru: 'Рендеринг' }, icon: 'layers', pages: ['rendering/modes', 'rendering/hydration', 'rendering/islands', 'rendering/seo', 'rendering/head', 'rendering/static-export'] },
  { title: { uz: 'Stillar', en: 'Styling', ru: 'Стили' }, icon: 'brush', pages: ['styling/scoped-css', 'styling/axl-css', 'styling/tailwind-scss', 'styling/global-css', 'styling/theming'] },
  { title: { uz: 'Server', en: 'Server', ru: 'Сервер' }, icon: 'server', pages: ['server/middleware', 'server/auth', 'server/sessions', 'server/security', 'server/csp', 'server/cors', 'server/database', 'server/migrations', 'server/websocket', 'server/jobs', 'server/plugins', 'server/logging'] },
  { title: { uz: 'Media', en: 'Media', ru: 'Медиа' }, icon: 'play', pages: ['media/image', 'media/video', 'media/video-engine', 'media/assets'] },
  { title: { uz: 'Deploy va platformalar', en: 'Deploy & platforms', ru: 'Деплой и платформы' }, icon: 'cloud', pages: ['deploy/node', 'deploy/vercel', 'deploy/docker', 'deploy/static', 'platforms/desktop', 'platforms/electron', 'platforms/mobile', 'platforms/app-server'] },
  { title: { uz: 'Misollar', en: 'Examples', ru: 'Примеры' }, icon: 'sparkles', pages: ['examples', 'examples/counter', 'examples/todo', 'examples/form', 'examples/auth', 'examples/search', 'examples/modal', 'examples/theme', 'examples/pagination', 'examples/infinite-scroll', 'examples/chat', 'examples/dashboard'] },
  { title: { uz: "Ma'lumotnoma", en: 'Reference', ru: 'Справочник' }, icon: 'book', pages: ['reference/cli', 'reference/config', 'reference/api', 'reference/api-server', 'reference/api-pulse', 'reference/errors', 'reference/vscode', 'reference/testing', 'reference/javascript-typescript', 'reference/performance', 'reference/troubleshooting', 'reference/browser-support', 'reference/migration', 'reference/glossary', 'reference/changelog'] },
]

                                                                                       

// one folder per language; a page missing in a language falls back to Uzbek (the original)
const ROOT = join(process.cwd(), 'src', 'content', 'docs')
const fileIn = (locale, path) => join(ROOT, locale, path === '' ? 'index.md' : `${path}.md`)
const fileFor = (locale, path) => {
  const own = fileIn(locale, path)
  if (locale === DEFAULT_LOCALE || existsSync(own)) return { file: own, fallback: false }
  return { file: fileIn(DEFAULT_LOCALE, path), fallback: true }
}
const exists = (path) => existsSync(fileIn(DEFAULT_LOCALE, path))
export const hrefFor = (locale, path) => localeHref(locale, path === '' ? '/docs' : `/docs/${path}`)

const cache = new Map()

function load(file) {
  const src = readFileSync(file, 'utf8')
  const { data, body } = parseFrontmatter(src)
  return { meta: { title: data['title'] ?? file, description: data['description'] ?? '' }, ...renderMarkdown(body) }
}

function read(locale, path) {
  const { file, fallback } = fileFor(locale, path)
  const mtime = statSync(file).mtimeMs
  const hit = cache.get(file)
  const data = hit !== undefined && hit.mtime === mtime ? hit.data : load(file)
  if (hit === undefined || hit.mtime !== mtime) cache.set(file, { mtime, data })
  return { ...data, fallback, file }
}

/** internal links in Markdown are written as /docs/…; other languages get their prefix */
const localizeLinks = (html, locale) =>
  locale === DEFAULT_LOCALE ? html : html.replace(/href="\/docs(?=[/"#])/g, `href="/${locale}/docs`)

const ORDER = NAV.flatMap(s => s.pages.map(p => ({ path: p, section: s.title })))

export function allPaths() {
  return ORDER.map(o => o.path)
}

export function getNav(locale) {
  return NAV.map(s => ({ title: s.title[locale], icon: s.icon, items: s.pages.filter(exists).map(p => ({ title: read(locale, p).meta.title, href: hrefFor(locale, p) })) }))
}

export function getDoc(locale, path) {
  const index = ORDER.findIndex(o => o.path === path)
  if (index === -1 || !exists(path)) return null
  const doc = read(locale, path)
  const link = (k) => {
    const o = ORDER[k]
    return o === undefined || !exists(o.path) ? null : { title: read(locale, o.path).meta.title, href: hrefFor(locale, o.path) }
  }
  return {
    path, href: hrefFor(locale, path), title: doc.meta.title, description: doc.meta.description, section: ORDER[index].section[locale],
    html: localizeLinks(doc.html, locale), toc: doc.toc, prev: link(index - 1), next: link(index + 1),
    source: doc.file.slice(doc.file.indexOf('src/content')), fallback: doc.fallback,
  }
}

/** compact index for the search dialog (written to public/search-index.<locale>.json by scripts/content.ts) */
export function searchIndex(locale) {
  return ORDER.filter(o => exists(o.path)).map(o => {
    const d = read(locale, o.path)
    return {
      t: d.meta.title, d: d.meta.description, s: o.section[locale], u: hrefFor(locale, o.path),
      h: d.sections.filter(s => s.id !== '').map(s => [s.heading, s.id, s.text.slice(0, 240)]),
    }
  })
}
