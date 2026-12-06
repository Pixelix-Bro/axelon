// Docs illustrations: node scripts/diagrams.js → public/docs-img/*.svg
// Every diagram is generated from a small spec (boxes, code, arrows) so all of them share one look:
// a dark glass panel, red accent, Inter-like UI type and monospace code. Labels are technical words and code,
// so the same picture serves the Uzbek, English and Russian docs (captions are written in the Markdown).
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'docs-img')
mkdirSync(out, { recursive: true })

const FONT = "Inter, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
const MONO = "'JetBrains Mono', 'SF Mono', Menlo, Consolas, monospace"
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// tiny syntax colouring for code lines inside boxes: one pass over the raw line, each token escaped once
const TOKENS = /(\/\/.*$)|('[^']*'|"[^"]*")|(<\/?[a-zA-Z][\w:-]*)|\b(import|from|export|async|function|const|return|await|default|if|new)\b/g
function code(line) {
  let out = '', last = 0
  for (const m of line.matchAll(TOKENS)) {
    out += esc(line.slice(last, m.index))
    const [t, com, str, tag, kw] = m
    if (com) out += `<tspan fill="#71717a">${esc(com)}</tspan>`
    else if (str) out += `<tspan fill="#a5d6a7">${esc(str)}</tspan>`
    else if (tag) out += esc(tag.startsWith('</') ? '</' : '<') + `<tspan fill="#ff7b72">${esc(tag.replace(/^<\/?/, ''))}</tspan>`
    else if (kw) out += `<tspan fill="#ff7b72">${kw}</tspan>`
    else out += esc(t)
    last = m.index + t.length
  }
  return out + esc(line.slice(last))
}

function box(n) {
  const r = 14
  const stroke = n.accent ? '#ff3b30' : 'rgba(255,255,255,0.14)'
  const fill = n.accent ? 'url(#accentFill)' : 'url(#glassFill)'
  let s = `<g${n.accent ? ' filter="url(#glow)"' : ''}><rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${n.accent ? 1.6 : 1}"/></g>`
  s += `<rect x="${n.x + 1}" y="${n.y + 1}" width="${n.w - 2}" height="${Math.min(30, n.h / 2)}" rx="${r - 1}" fill="url(#shine)"/>`
  let y = n.y + 30
  if (n.tag) { s += `<text x="${n.x + 18}" y="${n.y + 24}" font-family="${MONO}" font-size="11" letter-spacing="1.5" fill="${n.accent ? '#ff8a80' : '#a1a1aa'}">${esc(n.tag)}</text>`; y += 18 }
  if (n.title) { s += `<text x="${n.x + 18}" y="${y}" font-family="${FONT}" font-size="${n.big ? 22 : 16}" font-weight="700" fill="#fafafa">${esc(n.title)}</text>`; y += n.big ? 26 : 22 }
  for (const line of n.sub ?? []) { s += `<text x="${n.x + 18}" y="${y}" font-family="${FONT}" font-size="13" fill="#a1a1aa">${esc(line)}</text>`; y += 19 }
  if (n.code) {
    y += 6
    s += `<rect x="${n.x + 12}" y="${y - 16}" width="${n.w - 24}" height="${n.code.length * 19 + 14}" rx="8" fill="rgba(0,0,0,0.35)" stroke="rgba(255,255,255,0.06)"/>`
    for (const line of n.code) { s += `<text x="${n.x + 22}" y="${y + 2}" font-family="${MONO}" font-size="12.5" fill="#e4e4e7" xml:space="preserve">${code(line)}</text>`; y += 19 }
  }
  return s
}

function anchor(n, side) {
  return side === 'r' ? [n.x + n.w, n.y + n.h / 2] : side === 'l' ? [n.x, n.y + n.h / 2] : side === 't' ? [n.x + n.w / 2, n.y] : [n.x + n.w / 2, n.y + n.h]
}

function edge(e, nodes) {
  const a = nodes[e.from], b = nodes[e.to]
  const dx = (b.x + b.w / 2) - (a.x + a.w / 2), dy = (b.y + b.h / 2) - (a.y + a.h / 2)
  const horiz = e.dir ? e.dir === 'h' : Math.abs(dx) >= Math.abs(dy)
  const [x1, y1] = anchor(a, horiz ? (dx >= 0 ? 'r' : 'l') : (dy >= 0 ? 'b' : 't'))
  const [x2, y2] = anchor(b, horiz ? (dx >= 0 ? 'l' : 'r') : (dy >= 0 ? 't' : 'b'))
  const c = horiz ? `C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}` : `C ${x1} ${(y1 + y2) / 2}, ${x2} ${(y1 + y2) / 2}`
  const color = e.muted ? 'rgba(255,255,255,0.35)' : '#ff3b30'
  let s = `<path d="M ${x1} ${y1} ${c}, ${x2} ${y2}" fill="none" stroke="${color}" stroke-width="2"${e.dashed ? ' stroke-dasharray="6 6"' : ''} marker-end="url(#${e.muted ? 'arrowMuted' : 'arrow'})"/>`
  if (e.label) {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - (horiz ? 10 : 0)
    const w = e.label.length * 6.8 + 16
    s += `<rect x="${mx - w / 2}" y="${my - 13}" width="${w}" height="20" rx="10" fill="#0b0b0d" stroke="rgba(255,59,48,0.45)"/>`
    s += `<text x="${mx}" y="${my + 1}" text-anchor="middle" font-family="${MONO}" font-size="11" fill="#ffb4ae">${esc(e.label)}</text>`
  }
  return s
}

function diagram({ file, w, h, title, nodes, edges = [], notes = [] }) {
  const byId = Object.fromEntries(nodes.map(n => [n.id, n]))
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(title)}">
<defs>
  <radialGradient id="bgGlow" cx="0.82" cy="0.05" r="0.9"><stop offset="0" stop-color="#ff2d20" stop-opacity="0.22"/><stop offset="1" stop-color="#ff2d20" stop-opacity="0"/></radialGradient>
  <linearGradient id="glassFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="0.07"/><stop offset="1" stop-color="#ffffff" stop-opacity="0.02"/></linearGradient>
  <linearGradient id="accentFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff3b30" stop-opacity="0.22"/><stop offset="1" stop-color="#ff3b30" stop-opacity="0.06"/></linearGradient>
  <linearGradient id="shine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="0.08"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
  <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#ffffff" stroke-opacity="0.035"/></pattern>
  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="8" result="b"/><feColorMatrix in="b" values="0 0 0 0 1  0 0 0 0 0.2  0 0 0 0 0.15  0 0 0 0.55 0"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#ff3b30"/></marker>
  <marker id="arrowMuted" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="rgba(255,255,255,0.45)"/></marker>
</defs>
<rect width="${w}" height="${h}" rx="20" fill="#0c0c0e"/><rect width="${w}" height="${h}" rx="20" fill="url(#grid)"/><rect width="${w}" height="${h}" rx="20" fill="url(#bgGlow)"/>
<rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="19.5" fill="none" stroke="#ffffff" stroke-opacity="0.08"/>
<circle cx="28" cy="26" r="5" fill="#ff3b30"/><circle cx="46" cy="26" r="5" fill="#3f3f46"/><circle cx="64" cy="26" r="5" fill="#3f3f46"/>
<text x="${w - 24}" y="31" text-anchor="end" font-family="${MONO}" font-size="11" letter-spacing="2" fill="#71717a">AXELON · ${esc(title.toUpperCase())}</text>
`
  for (const e of edges) svg += edge(e, byId)
  for (const n of nodes) svg += box(n)
  for (const t of notes) svg += `<text x="${t.x}" y="${t.y}" font-family="${t.mono ? MONO : FONT}" font-size="${t.size ?? 12}" fill="${t.color ?? '#71717a'}"${t.anchor ? ` text-anchor="${t.anchor}"` : ''}>${esc(t.text)}</text>`
  svg += '</svg>\n'
  writeFileSync(join(out, `${file}.svg`), svg)
  return file
}

// ------------------------------------------------------------------------------------------------- specs
const D = []

D.push(diagram({
  file: 'request-lifecycle', w: 1200, h: 430, title: 'Request lifecycle',
  nodes: [
    { id: 'b', x: 30, y: 70, w: 190, h: 120, tag: 'BROWSER', title: 'GET /blog/hello', sub: ['link, address bar', 'or prefetch'] },
    { id: 'm', x: 260, y: 70, w: 200, h: 120, tag: 'SERVER', title: 'Middleware', sub: ['host guard, CSP nonce', 'CSRF, rate limit, session'] },
    { id: 'r', x: 500, y: 70, w: 190, h: 120, tag: 'ROUTER', title: 'Match route', sub: ['src/routes/blog/', '[slug]/page.axl'] },
    { id: 'l', x: 730, y: 70, w: 200, h: 120, tag: 'DATA', title: 'load()', sub: ['server only', 'params, query, ctx'], accent: true },
    { id: 's', x: 970, y: 70, w: 200, h: 120, tag: 'SSR', title: 'Render', sub: ['layouts + page', '→ HTML stream'] },
    { id: 'h', x: 730, y: 260, w: 440, h: 130, tag: 'BROWSER', title: 'HTML first, then hydration', sub: ['visible content arrives at once (SEO, slow phones)', 'the JS adopts the existing DOM — no re-render', 'next pages: only JSON from /__axelon/data'], accent: true },
    { id: 'x', x: 30, y: 260, w: 640, h: 130, tag: 'RESPONSE', title: 'What the server sends', code: ['<html lang="uz"> … <title>Hello</title>', '<main>…rendered page…</main>', '<script type="module" nonce="…" src="/_axelon/…">'] },
  ],
  edges: [{ from: 'b', to: 'm' }, { from: 'm', to: 'r' }, { from: 'r', to: 'l' }, { from: 'l', to: 's', label: 'data' }, { from: 's', to: 'h', label: 'HTML' }],
}))

D.push(diagram({
  file: 'rendering-modes', w: 1200, h: 400, title: 'Rendering modes',
  nodes: [
    { id: 'ssr', x: 30, y: 70, w: 270, h: 300, tag: 'render: "ssr"', title: 'Server rendering', sub: ['HTML on every request', 'fresh, per-user data', 'dashboards, accounts'], code: ['export async function load(){', '  return { me: await db.me() }', '}'], accent: true },
    { id: 'ssg', x: 320, y: 70, w: 270, h: 300, tag: 'render: "ssg"', title: 'Static generation', sub: ['HTML at build time', 'served as files, CDN-fast', 'docs, blogs, marketing'], code: ['export function entries(){', "  return [{ slug: 'hello' }]", '}'] },
    { id: 'csr', x: 610, y: 70, w: 270, h: 300, tag: 'render: "csr"', title: 'Client rendering', sub: ['empty shell + JS', 'no SEO, app-like', 'admin panels, tools'], code: ['<config>', '{ "render": "csr" }', '</config>'] },
    { id: 'isl', x: 900, y: 70, w: 270, h: 300, tag: 'client: false', title: 'Islands / no JS', sub: ['HTML only, 0 KB JS', 'interactive parts opt in', 'content pages'], code: ['<config>', '{ "client": false }', '</config>'] },
  ],
}))

D.push(diagram({
  file: 'reactivity-graph', w: 1200, h: 380, title: 'Fine-grained reactivity',
  nodes: [
    { id: 'st', x: 40, y: 50, w: 250, h: 120, tag: 'SOURCE', title: 'state(0)', code: ['count.value += 1'], accent: true },
    { id: 'cp', x: 360, y: 180, w: 260, h: 120, tag: 'DERIVED', title: 'computed()', code: ['count.value * 2'] },
    { id: 't1', x: 700, y: 50, w: 460, h: 90, tag: 'DOM TEXT NODE', title: '{{ count.value }}', sub: ['updated directly — nothing else re-renders'] },
    { id: 't2', x: 700, y: 195, w: 460, h: 90, tag: 'DOM ATTRIBUTE', title: ':disabled="doubled.value > 10"', sub: ['one setAttribute call'] },
    { id: 'ef', x: 40, y: 220, w: 250, h: 90, tag: 'SIDE EFFECT', title: 'effect() / watch()', sub: ['logs, storage, fetch'] },
  ],
  edges: [{ from: 'st', to: 'cp' }, { from: 'st', to: 't1', label: 'write' }, { from: 'cp', to: 't2' }, { from: 'st', to: 'ef', muted: true }],
  notes: [{ x: 40, y: 360, text: 'No virtual DOM: each binding subscribes to exactly the values it reads.', size: 13, color: '#a1a1aa' }],
}))

D.push(diagram({
  file: 'routing-tree', w: 1200, h: 360, title: 'File-based routing',
  nodes: [
    { id: 'f', x: 30, y: 60, w: 520, h: 270, tag: 'src/routes/', title: 'Files', code: ['_layout.axl', 'page.axl                    ', 'about/page.axl', 'blog/page.axl', 'blog/[slug]/page.axl', 'docs/[...path]/page.axl', '[[lang]]/pricing/page.axl', '(marketing)/landing/page.axl', 'not-found.axl'] },
    { id: 'u', x: 650, y: 60, w: 520, h: 270, tag: 'URL', title: 'Routes', accent: true, code: ['(wraps every page)', '/', '/about', '/blog', '/blog/hello  → params.slug', '/docs/a/b/c  → params.path', '/pricing  and  /en/pricing', '/landing  (group not in URL)', '404 for everything else'] },
  ],
  edges: [{ from: 'f', to: 'u', label: 'folder = URL' }],
}))

D.push(diagram({
  file: 'layouts', w: 1200, h: 400, title: 'Nested layouts',
  nodes: [
    { id: 'root', x: 30, y: 60, w: 1140, h: 320, tag: 'src/routes/_layout.axl', title: 'Root layout — header, footer, <slot />' },
    { id: 'dash', x: 70, y: 150, w: 1060, h: 210, tag: 'src/routes/dashboard/_layout.axl', title: 'Dashboard layout — sidebar', accent: true },
    { id: 'page', x: 420, y: 230, w: 680, h: 110, tag: 'src/routes/dashboard/settings/page.axl', title: 'Page', sub: ['rendered where the inner layout puts <slot />'] },
  ],
}))

D.push(diagram({
  file: 'load-data', w: 1200, h: 400, title: 'load() and navigation',
  nodes: [
    { id: 'first', x: 30, y: 70, w: 360, h: 150, tag: 'FIRST VISIT', title: 'Full HTML', sub: ['load() runs on the server', 'data is embedded in the page'] },
    { id: 'load', x: 420, y: 70, w: 360, h: 150, tag: 'SERVER', title: 'export async function load()', code: ["const post = await db.post(slug)", 'return { title: post.title, post }'], accent: true },
    { id: 'props', x: 810, y: 70, w: 360, h: 150, tag: 'COMPONENT', title: 'props.data', code: ['{{ props.data.post.title }}'] },
    { id: 'nav', x: 30, y: 260, w: 560, h: 110, tag: 'NEXT PAGES', title: 'Click / hover → GET /__axelon/data?path=…', sub: ['only JSON travels; layout stays, page swaps'] },
    { id: 'title', x: 620, y: 260, w: 550, h: 110, tag: 'SEO', title: 'title / description → <head>', sub: ['HttpError(404) → real 404 status'] },
  ],
  edges: [{ from: 'first', to: 'load' }, { from: 'load', to: 'props' }, { from: 'nav', to: 'load', muted: true, dashed: true, dir: 'v' }, { from: 'load', to: 'title', muted: true, dir: 'v' }],
}))

D.push(diagram({
  file: 'api-route', w: 1200, h: 380, title: 'API route',
  nodes: [
    { id: 'req', x: 30, y: 80, w: 220, h: 120, tag: 'REQUEST', title: 'POST /api/notes', code: ['{ "text": "Hi" }'] },
    { id: 'guard', x: 290, y: 80, w: 230, h: 120, tag: 'BUILT IN', title: 'Guards', sub: ['CSRF · rate limit', 'body size limit'] },
    { id: 'val', x: 560, y: 80, w: 250, h: 120, tag: 'VALIDATION', title: 'validateJson(ctx, Note)', sub: ['wrong input → 422'] },
    { id: 'h', x: 850, y: 80, w: 320, h: 120, tag: 'src/api/notes.js', title: 'export async function POST(ctx)', code: ['return { id: await notes.add(t) }'], accent: true },
    { id: 'res', x: 850, y: 250, w: 320, h: 100, tag: 'RESPONSE', title: '200 application/json', sub: ['objects become JSON automatically'] },
    { id: 'err', x: 560, y: 250, w: 250, h: 100, tag: 'ERROR', title: '422 { error: { details } }', sub: ['handler is never called'] },
  ],
  edges: [{ from: 'req', to: 'guard' }, { from: 'guard', to: 'val' }, { from: 'val', to: 'h', label: 'valid' }, { from: 'h', to: 'res' }, { from: 'val', to: 'err', muted: true, dir: 'v' }],
}))

D.push(diagram({
  file: 'hydration', w: 1200, h: 360, title: 'Hydration',
  nodes: [
    { id: 'html', x: 30, y: 70, w: 340, h: 250, tag: '1 · SERVER HTML', title: 'Visible immediately', code: ['<button>3 clicks</button>', '<ul><li>A</li><li>B</li></ul>'] },
    { id: 'js', x: 430, y: 70, w: 340, h: 250, tag: '2 · BROWSER JS', title: 'Adopts the same nodes', sub: ['no second render', 'event listeners attached', 'state restored from the page'], accent: true },
    { id: 'live', x: 830, y: 70, w: 340, h: 250, tag: '3 · INTERACTIVE', title: 'Fine-grained updates', sub: ['click → one text node changes', 'mismatch → dev warning with', 'the component and the node'] },
  ],
  edges: [{ from: 'html', to: 'js' }, { from: 'js', to: 'live' }],
}))

D.push(diagram({
  file: 'islands', w: 1200, h: 360, title: 'Islands',
  nodes: [
    { id: 'page', x: 30, y: 60, w: 1140, h: 270, tag: 'page.axl  { "client": false }', title: 'Static HTML — 0 KB of page JavaScript' },
    { id: 'i1', x: 70, y: 150, w: 330, h: 150, tag: 'ISLAND', title: '<SearchBox />', sub: ['{ "client": true }', 'hydrates on its own'], accent: true },
    { id: 't', x: 430, y: 150, w: 330, h: 150, tag: 'STATIC', title: 'Article text', sub: ['plain HTML, never hydrated'] },
    { id: 'i2', x: 790, y: 150, w: 340, h: 150, tag: 'ISLAND', title: '<LikeButton />', sub: ['ships only its own code'], accent: true },
  ],
}))

D.push(diagram({
  file: 'security-layers', w: 1200, h: 430, title: 'Secure by default',
  nodes: [
    { id: 'a', x: 30, y: 60, w: 360, h: 100, tag: 'TRANSPORT', title: 'Host allow-list · HTTPS headers', sub: ['HSTS, X-Content-Type-Options, frame-ancestors'] },
    { id: 'b', x: 420, y: 60, w: 360, h: 100, tag: 'SCRIPTS', title: 'CSP with per-request nonce', sub: ['no inline handlers, no eval'], accent: true },
    { id: 'c', x: 810, y: 60, w: 360, h: 100, tag: 'FORMS', title: 'CSRF protection', sub: ['Origin / Sec-Fetch-Site checks'] },
    { id: 'd', x: 30, y: 190, w: 360, h: 100, tag: 'ABUSE', title: 'Rate limiting', sub: ['per address, /api and data requests'] },
    { id: 'e', x: 420, y: 190, w: 360, h: 100, tag: 'ACCOUNTS', title: 'Signed sessions · scrypt', sub: ['HttpOnly, SameSite cookies'] },
    { id: 'f', x: 810, y: 190, w: 360, h: 100, tag: 'INPUT', title: 'Validation · body limits', sub: ['v.object(…) → 422'] },
    { id: 'g', x: 30, y: 320, w: 1140, h: 80, tag: 'OUTPUT', title: '{{ }} is always escaped · javascript: URLs dropped · unsafe:html must be explicit', accent: true },
  ],
}))

D.push(diagram({
  file: 'i18n-routing', w: 1200, h: 340, title: 'Languages',
  nodes: [
    { id: 'u', x: 30, y: 80, w: 300, h: 200, tag: 'URLS', title: 'One page, three URLs', code: ['/pricing', '/en/pricing', '/ru/pricing'] },
    { id: 'r', x: 450, y: 80, w: 300, h: 200, tag: 'FILE', title: '[[lang]]/pricing/page.axl', sub: ['params.lang: undefined | en | ru'], accent: true },
    { id: 'c', x: 870, y: 80, w: 300, h: 200, tag: 'CONFIG', title: 'axelon.config.mjs', code: ['i18n: {', "  locales: ['uz','en','ru'],", "  defaultLocale: 'uz' }"] },
  ],
  edges: [{ from: 'u', to: 'r' }, { from: 'c', to: 'r', muted: true }],
  notes: [{ x: 30, y: 315, text: 'hreflang links, <html lang> and the sitemap are generated for every language.', size: 13, color: '#a1a1aa' }],
}))

D.push(diagram({
  file: 'platforms', w: 1200, h: 380, title: 'One codebase',
  nodes: [
    { id: 'src', x: 450, y: 60, w: 300, h: 110, tag: 'src/', title: '.axl components', sub: ['one project, one language'], accent: true, big: true },
    { id: 'w', x: 30, y: 230, w: 180, h: 110, tag: 'WEB', title: 'SSR · SSG', sub: ['Node, Vercel, Docker'] },
    { id: 'a', x: 230, y: 230, w: 180, h: 110, tag: 'ANDROID', title: 'Capacitor', sub: ['APK / AAB'] },
    { id: 'i', x: 430, y: 230, w: 160, h: 110, tag: 'iOS', title: 'Capacitor', sub: ['Xcode'] },
    { id: 'win', x: 610, y: 230, w: 180, h: 110, tag: 'WINDOWS', title: 'Tauri', sub: ['or Electron'] },
    { id: 'mac', x: 810, y: 230, w: 170, h: 110, tag: 'macOS', title: 'Tauri', sub: ['or Electron'] },
    { id: 'lin', x: 1000, y: 230, w: 170, h: 110, tag: 'LINUX', title: 'Tauri', sub: ['or Electron'] },
  ],
  edges: ['w', 'a', 'i', 'win', 'mac', 'lin'].map(t => ({ from: 'src', to: t, dir: 'v' })),
}))

D.push(diagram({
  file: 'project-structure', w: 1200, h: 470, title: 'Project structure',
  nodes: [
    { id: 'c', x: 30, y: 60, w: 560, h: 380, tag: 'BROWSER + SERVER', title: 'Runs in both', code: ['src/routes/            pages, layouts', 'src/components/        components', 'src/styles/app.css     global CSS', 'public/                files as-is', 'axelon.config.mjs      settings'] },
    { id: 's', x: 610, y: 60, w: 560, h: 380, tag: 'SERVER ONLY', title: 'Never sent to the browser', accent: true, code: ['src/api/               API routes', 'src/server/db.js       database', 'src/server/auth.js     sessions', 'src/server/middleware.js', 'export function load()', ".env                   secrets"] },
  ],
}))

D.push(diagram({
  file: 'pulse-pipeline', w: 1200, h: 330, title: 'Pulse pipeline',
  nodes: [
    ['i', 'interceptors'], ['c', 'cache'], ['d', 'dedupe'], ['r', 'retry'], ['q', 'queue'], ['t', 'timeout'], ['x', 'transport'],
  ].map(([id, title], k) => ({ id, x: 30 + k * 165, y: 110, w: 145, h: 110, tag: `0${k + 1}`, title, accent: id === 'x' })),
  edges: ['i', 'c', 'd', 'r', 'q', 't'].map((f, k) => ({ from: f, to: ['c', 'd', 'r', 'q', 't', 'x'][k] })),
  notes: [{ x: 30, y: 280, text: "pulse.get('/api/users') → every request passes the same stages; on the server the transport also blocks private networks (SSRF).", size: 13, color: '#a1a1aa' }],
}))

D.push(diagram({
  file: 'component-anatomy', w: 1200, h: 470, title: '.axl file',
  nodes: [
    { id: 's', x: 30, y: 60, w: 560, h: 190, tag: '<script>', title: 'Logic', code: ["import { state } from '@axelon/core'", 'const count = state(0)', 'function add() { count.value += 1 }'], accent: true },
    { id: 't', x: 610, y: 60, w: 560, h: 190, tag: '<template>', title: 'View', code: ['<button on:click="add">', '  {{ count.value }}', '</button>'] },
    { id: 'y', x: 30, y: 270, w: 560, h: 170, tag: '<style scoped>', title: 'Styles', code: ['button { border-radius: 12px }'] },
    { id: 'g', x: 610, y: 270, w: 560, h: 170, tag: '<config>', title: 'Static settings', code: ['{ "render": "ssg", "title": "Home" }'] },
  ],
}))

D.push(diagram({
  file: 'deploy-targets', w: 1200, h: 360, title: 'Deploy',
  nodes: [
    { id: 'b', x: 30, y: 110, w: 260, h: 140, tag: 'npm run build', title: '.axelon/', sub: ['server + client bundles', 'pre-rendered pages'], accent: true },
    { id: 'n', x: 400, y: 40, w: 340, h: 110, tag: 'NODE', title: 'npm start', sub: ['any VPS, PM2, systemd'] },
    { id: 'd', x: 400, y: 200, w: 340, h: 110, tag: 'DOCKER', title: 'docker build .', sub: ['generated Dockerfile'] },
    { id: 'v', x: 830, y: 40, w: 340, h: 110, tag: 'VERCEL', title: 'vercel deploy', sub: ['vercel.json included'] },
    { id: 's', x: 830, y: 200, w: 340, h: 110, tag: 'STATIC', title: 'axelon export dist', sub: ['any static host / CDN'] },
  ],
  edges: [{ from: 'b', to: 'n' }, { from: 'b', to: 'd' }, { from: 'n', to: 'v', muted: true, label: 'or' }, { from: 'd', to: 's', muted: true, label: 'or' }],
}))

console.log(`docs illustrations: ${D.length} → public/docs-img/`)
