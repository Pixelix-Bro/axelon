// Markdown → HTML for the docs (server only, build time). A deliberate subset with a few docs extensions:
//   ```lang title="file.axl" {2,4-5}   code block (file name, highlighted lines)
//   ::: code-group … :::                  tabs made of the code blocks inside (title = tab label)
//   ::: tip|note|warning|danger [Title]   callouts
//   ::: steps … :::                       numbered steps (### headings inside)
//   ::: cards … :::                       link cards: "- [Title](/href) Description"
// Raw HTML is not allowed (escaped), except <kbd>…</kbd>.
import { escapeHtml, highlight } from './highlight.js'
import { existsSync, readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

// the module also runs from the compiled copy in .axelon/server: try the project root (cwd) first, then the source tree
const PUBLIC_DIRS = [join(process.cwd(), 'public'), join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'public')]

export function slugify(text) {
  return text.toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[ʻʼ'’`"]/g, '')
    .replace(/&[a-z]+;/g, '')
    .replace(/[^a-z0-9Ѐ-ӿ]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'section'
}

const LANG_LABEL = {
  axl: 'Axelon', html: 'HTML', js: 'JavaScript', ts: 'TypeScript', css: 'CSS', scss: 'SCSS', bash: 'Terminal', sh: 'Terminal',
  json: 'JSON', sql: 'SQL', txt: 'Matn', text: 'Matn',
}

// ---------------------------------------------------------------- inline
// intrinsic size of a local SVG diagram (public/…): width/height on <img> reserve the space → no layout shift
const sizes = new Map()
function imageSize(src) {
  if (!src.startsWith('/') || !src.endsWith('.svg')) return null
  if (sizes.has(src)) return sizes.get(src)
  let size = null
  try {
    const dir = PUBLIC_DIRS.find(d => existsSync(join(d, src)))
    if (dir === undefined) { sizes.set(src, null); return null }
    const head = readFileSync(join(dir, src), 'utf8').slice(0, 600)
    const w = /\bwidth="(\d+(?:\.\d+)?)"/.exec(head), h = /\bheight="(\d+(?:\.\d+)?)"/.exec(head)
    const vb = /viewBox="[\d.]+ [\d.]+ ([\d.]+) ([\d.]+)"/.exec(head)
    if (w && h) size = { w: Math.round(Number(w[1])), h: Math.round(Number(h[1])) }
    else if (vb) size = { w: Math.round(Number(vb[1])), h: Math.round(Number(vb[2])) }
  } catch { /* missing file: the docs checker reports it */ }
  sizes.set(src, size)
  return size
}

export function inline(src) {
  // code spans become placeholders first, so nothing inside them is interpreted — but emphasis and links can
  // still wrap them (**`src/routes` folder**, [`load()`](/docs/data/load))
  const codes = []
  let s = escapeHtml(src.replace(/(`+)(?!`)([\s\S]*?[^`])\1(?!`)/g, (_m, _ticks, body) => {
    codes.push(`<code>${escapeHtml(body.replace(/^\s|\s$/g, ''))}</code>`)
    return `\u0000${codes.length - 1}\u0000`
  }))
  s = s.replace(/&lt;kbd&gt;(.*?)&lt;\/kbd&gt;/g, '<kbd>$1</kbd>')
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, text, href) => {
    const external = /^https?:\/\//.test(href)
    return `<a href="${href}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${text}${external ? '<span class="ext" aria-hidden="true">↗</span>' : ''}</a>`
  })
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  s = s.replace(/(^|[^*\w])\*(?!\s)(.+?)\*(?!\w)/g, '$1<em>$2</em>')
  return s.replace(/\u0000(\d+)\u0000/g, (_m, i) => codes[Number(i)])
}

const stripTags = (s) => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&')

// ---------------------------------------------------------------- code blocks
function parseLines(spec) {
  const set = new Set()
  for (const part of spec.split(',')) {
    const [a, b] = part.split('-').map(Number)
    if (a === undefined || Number.isNaN(a)) continue
    for (let n = a; n <= (b ?? a); n++) set.add(n)
  }
  return set
}

/** wraps every line of highlighted HTML in <span class="line">, re-opening spans that cross line breaks */
function wrapLines(html, marked) {
  const open = []
  return html.split('\n').map((line, index) => {
    const prefix = open.join('')
    for (const m of line.matchAll(/<span class="[^"]*">|<\/span>/g)) {
      if (m[0] === '</span>') open.pop()
      else open.push(m[0])
    }
    const suffix = '</span>'.repeat(open.length)
    return `<span class="line${marked.has(index + 1) ? ' hl' : ''}">${prefix}${line}${suffix}</span>`
  }).join('\n')
}

function codeBlock(lang, meta, code) {
  const title = /title="([^"]*)"/.exec(meta)?.[1] ?? ''
  const marks = parseLines(/\{([\d,\s-]+)\}/.exec(meta)?.[1] ?? '')
  const label = title || LANG_LABEL[lang] || lang.toUpperCase() || 'Kod'
  const body = wrapLines(highlight(code, lang), marks)
  const head = title !== '' || lang === 'bash' || lang === 'sh'
    ? `<figcaption><span class="dot lang-${escapeHtml(lang || 'txt')}" aria-hidden="true"></span>${escapeHtml(title || label)}</figcaption>`
    : ''
  const html = `<figure class="code${head ? ' has-head' : ''}" data-lang="${escapeHtml(lang)}">${head}` +
    `<button type="button" class="copy" data-copy aria-label="Kodni nusxalash"><span>Nusxa</span></button>` +
    `<pre><code>${body}</code></pre></figure>`
  return { html, label }
}

// ---------------------------------------------------------------- blocks

function heading(level, text, st, inSteps = false) {
  let id = slugify(text)
  while (st.ids.has(id)) id += '-2'
  st.ids.add(id)
  const content = inline(text)
  if (level === 2 || level === 3) st.toc.push({ id, text: stripTags(content), level })
  st.sections.push({ id, heading: stripTags(content), text: '' })
  return `<h${level} id="${id}"${inSteps && level === 3 ? ' class="step"' : ''}><a class="anchor" href="#${id}" aria-hidden="true" tabindex="-1">#</a>${content}</h${level}>`
}

function addText(st, text) {
  const last = st.sections[st.sections.length - 1]
  if (last !== undefined) last.text += ' ' + text
  else st.sections.push({ id: '', heading: '', text })
}

function blocks(lines, st, ctx = {}) {
  let out = ''
  let i = 0
  const isBlank = (l) => l === undefined || l.trim() === ''
  while (i < lines.length) {
    const line = lines[i]
    if (isBlank(line)) { i++; continue }

    // fenced code
    let m = /^(\s*)```([\w-]*)(.*)$/.exec(line)
    if (m !== null) {
      const indent = m[1].length
      const code = []
      i++
      while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) { code.push(lines[i].slice(Math.min(indent, lines[i].length - lines[i].trimStart().length))); i++ }
      i++
      out += codeBlock(m[2], m[3], code.join('\n')).html
      addText(st, code.join(' ').slice(0, 200))
      continue
    }

    // containers
    m = /^:::\s*([\w-]+)\s*(.*)$/.exec(line)
    if (m !== null) {
      const kind = m[1]
      const arg = m[2].trim()
      const inner = []
      let depth = 1
      let inFence = false
      i++
      while (i < lines.length) {
        const l = lines[i]
        if (/^\s*```/.test(l)) inFence = !inFence
        if (!inFence && /^:::\s*[\w-]+/.test(l)) depth++
        if (!inFence && /^:::\s*$/.test(l)) { depth--; if (depth === 0) break }
        inner.push(l)
        i++
      }
      i++
      out += container(kind, arg, inner, st)
      continue
    }

    // headings
    m = /^(#{1,4})\s+(.+?)\s*#*$/.exec(line)
    if (m !== null) { out += heading(m[1].length, m[2], st, ctx.steps); i++; continue }

    // rule
    if (/^(-{3,}|\*{3,})\s*$/.test(line)) { out += '<hr />'; i++; continue }

    // table
    if (/^\s*\|/.test(line) && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1] ?? '')) {
      const row = (l) => l.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(c => c.trim().replace(/\\\|/g, '|'))
      const head = row(line)
      const aligns = row(lines[i + 1]).map(c => (c.endsWith(':') ? (c.startsWith(':') ? 'center' : 'right') : ''))
      i += 2
      const body = []
      while (i < lines.length && /^\s*\|/.test(lines[i])) { body.push(row(lines[i])); i++ }
      const cell = (tag, c, k) => `<${tag}${aligns[k] ? ` style="text-align:${aligns[k]}"` : ''}>${inline(c)}</${tag}>`
      out += `<div class="table"><table><thead><tr>${head.map((c, k) => cell('th', c, k)).join('')}</tr></thead><tbody>` +
        body.map(r => `<tr>${r.map((c, k) => cell('td', c, k)).join('')}</tr>`).join('') + '</tbody></table></div>'
      addText(st, [head, ...body].flat().join(' '))
      continue
    }

    // blockquote
    if (/^\s*>/.test(line)) {
      const inner = []
      while (i < lines.length && /^\s*>/.test(lines[i])) { inner.push(lines[i].replace(/^\s*>\s?/, '')); i++ }
      out += `<blockquote>${blocks(inner, st)}</blockquote>`
      continue
    }

    // lists
    m = /^(\s*)([-*]|\d+\.)\s+/.exec(line)
    if (m !== null) {
      const base = m[1].length
      const ordered = /\d/.test(m[2])
      const items = []
      while (i < lines.length) {
        const l = lines[i]
        const im = /^(\s*)([-*]|\d+\.)\s+(.*)$/.exec(l)
        if (im !== null && im[1].length === base && /\d/.test(im[2]) === ordered) { items.push([im[3]]); i++; continue }
        if (isBlank(l)) {
          const next = lines[i + 1]
          if (next !== undefined && (next.length - next.trimStart().length > base)) { items[items.length - 1].push(''); i++; continue }
          break
        }
        const indent = l.length - l.trimStart().length
        if (indent > base) { items[items.length - 1].push(l.slice(Math.min(base + (ordered ? 3 : 2), indent))); i++; continue }
        if (im === null && items.length > 0 && !/^\s*(```|:::|#|\|)/.test(l)) { items[items.length - 1].push(l.trim()); i++; continue }
        break
      }
      const start = ordered ? Number(/\d+/.exec(m[2]) [0]) : 1
      const tag = ordered ? 'ol' : 'ul'
      out += `<${tag}${ordered && start !== 1 ? ` start="${start}"` : ''}>` + items.map(item => {
        const tight = !item.some(l => l === '') && !item.slice(1).some(l => /^\s*([-*]|\d+\.)\s|```|:::/.test(l))
        if (tight && item.length >= 1 && !item.slice(1).some(l => /^\s*([-*]|\d+\.)\s/.test(l))) {
          addText(st, item.join(' '))
          return `<li>${inline(item.join(' '))}</li>`
        }
        // first paragraph inline, rest as blocks
        const firstEnd = item.findIndex((l, k) => k > 0 && (l === '' || /^\s*([-*]|\d+\.)\s|^\s*```|^:::/.test(l)))
        const head = item.slice(0, firstEnd === -1 ? item.length : firstEnd)
        const rest = firstEnd === -1 ? [] : item.slice(firstEnd)
        addText(st, head.join(' '))
        return `<li>${inline(head.join(' '))}${blocks(rest, st)}</li>`
      }).join('') + `</${tag}>`
      continue
    }

    // figure: a line with only an image — ![alt](src "caption")
    const fig = /^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)\s*$/.exec(line.trim())
    if (fig !== null) {
      const [, alt, src, caption] = fig
      const size = imageSize(src)
      out += `<figure class="shot"><img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}"${size ? ` width="${size.w}" height="${size.h}"` : ''} loading="lazy" decoding="async">${caption ? `<figcaption>${inline(caption)}</figcaption>` : ''}</figure>`
      if (caption) addText(st, caption)
      i++
      continue
    }

    // paragraph
    const para = []
    while (i < lines.length && !isBlank(lines[i]) && !/^(\s*```|:::|#{1,4}\s|\s*>|\s*([-*]|\d+\.)\s|\s*\|)/.test(lines[i])) { para.push(lines[i].trim()); i++ }
    if (para.length === 0) { para.push(line.trim()); i++ }
    const html = inline(para.join(' '))
    addText(st, stripTags(html))
    out += `<p>${html}</p>`
  }
  return out
}

const CALLOUT_TITLE = { tip: 'Maslahat', note: 'Eslatma', warning: 'Diqqat', danger: 'Xavfli', info: 'Ma\'lumot' }

function container(kind, arg, inner, st) {
  if (kind === 'code-group') {
    const tabs = []
    let i = 0
    while (i < inner.length) {
      const m = /^\s*```([\w-]*)(.*)$/.exec(inner[i])
      if (m === null) { i++; continue }
      const code = []
      i++
      while (i < inner.length && !/^\s*```\s*$/.test(inner[i])) { code.push(inner[i]); i++ }
      i++
      tabs.push(codeBlock(m[1], m[2], code.join('\n')))
      addText(st, code.join(' ').slice(0, 160))
    }
    return `<div class="code-group" data-tabs><div class="cg-tabs" role="tablist">` +
      tabs.map((t, k) => `<button type="button" role="tab" data-tab="${k}" aria-selected="${k === 0}">${escapeHtml(t.label)}</button>`).join('') +
      `</div>` + tabs.map((t, k) => `<div class="cg-panel" role="tabpanel" data-panel="${k}"${k === 0 ? '' : ' hidden'}>${t.html}</div>`).join('') + '</div>'
  }
  if (kind === 'cards') {
    const cards = inner.map(l => /^\s*-\s+\[([^\]]+)\]\(([^)]+)\)\s*(.*)$/.exec(l)).filter(m => m !== null)
    for (const m of cards) addText(st, `${m[1]} ${m[3]}`)
    return `<div class="cards">` + cards.map(m => `<a class="card" href="${escapeHtml(m[2])}"><strong>${inline(m[1])}</strong>` +
      (m[3] ? `<span>${inline(m[3])}</span>` : '') + `<span class="arrow" aria-hidden="true">→</span></a>`).join('') + '</div>'
  }
  if (kind === 'steps') return `<div class="steps">${blocks(inner, st, { steps: true })}</div>`
  const title = arg || CALLOUT_TITLE[kind] || kind
  return `<div class="callout ${escapeHtml(kind)}"><p class="callout-title"><span class="ci" aria-hidden="true"></span>${inline(title)}</p>${blocks(inner, st)}</div>`
}

export function parseFrontmatter(src) {
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(src)
  if (m === null) return { data: {}, body: src }
  const data = {}
  for (const line of m[1].split('\n')) {
    const kv = /^(\w+):\s*(.*)$/.exec(line)
    if (kv !== null) data[kv[1]] = kv[2].replace(/^["']|["']$/g, '')
  }
  return { data, body: src.slice(m[0].length) }
}

export function renderMarkdown(src) {
  const st = { toc: [], sections: [], ids: new Set() }
  const html = blocks(src.replace(/\r\n/g, '\n').split('\n'), st)
  const sections = st.sections.map(s => ({ ...s, text: s.text.replace(/\s+/g, ' ').trim() }))
  return { html, toc: st.toc, sections, text: sections.map(s => `${s.heading} ${s.text}`).join(' ') }
}
