// Syntax highlighting for the docs (server only, runs at build time). Small hand-written tokenizers for the languages
// the docs use: axl/html, js/ts, css/scss, bash, json, sql. Output: <span class="t-…"> around tokens, HTML-escaped.

export const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const span = (cls, text) => (text === '' ? '' : `<span class="t-${cls}">${escapeHtml(text)}</span>`)

function run(code, rules) {
  const sticky = rules.map(([re, cls]) => [new RegExp(re.source, re.flags.includes('y') ? re.flags : re.flags + 'y'), cls])
  let out = ''
  let plain = ''
  let i = 0
  outer: while (i < code.length) {
    for (const [re, cls] of sticky) {
      re.lastIndex = i
      const m = re.exec(code)
      if (m !== null && m[0].length > 0) {
        out += escapeHtml(plain)
        plain = ''
        out += typeof cls === 'function' ? cls(m[0]) : span(cls, m[0])
        i += m[0].length
        continue outer
      }
    }
    plain += code[i]
    i++
  }
  return out + escapeHtml(plain)
}

const JS_KEYWORDS = new Set(('import export from default const let var function return if else for while do switch case break continue ' +
  'new class extends async await try catch finally throw typeof instanceof in of void delete yield as satisfies type interface ' +
  'enum implements readonly keyof declare namespace public private protected static get set').split(' '))
const JS_LITERALS = new Set(['true', 'false', 'null', 'undefined', 'this', 'NaN', 'Infinity'])

function jsWord(word, next) {
  if (JS_KEYWORDS.has(word)) return span('kw', word)
  if (JS_LITERALS.has(word)) return span('lit', word)
  if (/^[A-Z]/.test(word)) return span('type', word)
  if (next === '(') return span('fn', word)
  return escapeHtml(word)
}

export function highlightJs(code) {
  let out = ''
  let plain = ''
  let i = 0
  const flush = () => { out += escapeHtml(plain); plain = '' }
  while (i < code.length) {
    const rest = code.slice(i)
    const prev = code[i - 1] ?? ''
    let m
    let html
    if ((m = /^\/\/[^\n]*/.exec(rest)) !== null || (m = /^\/\*[\s\S]*?\*\//.exec(rest)) !== null) html = span('com', m[0])
    else if ((m = /^`(?:\\[\s\S]|[^`\\])*`/.exec(rest)) !== null) html = templateString(m[0])
    else if ((m = /^'(?:\\.|[^'\\\n])*'|^"(?:\\.|[^"\\\n])*"/.exec(rest)) !== null) html = span('str', m[0])
    else if (!/[\w$]/.test(prev) && (m = /^\d[\d_]*(?:\.\d+)?(?:e[+-]?\d+)?n?/i.exec(rest)) !== null) html = span('num', m[0])
    else if (!/[\w$]/.test(prev) && (m = /^[A-Za-z_$][\w$]*/.exec(rest)) !== null) {
      const next = /^\s*(\S)/.exec(code.slice(i + m[0].length))?.[1] ?? ''
      html = prev === '.' ? span(next === '(' ? 'fn' : 'prop', m[0]) : jsWord(m[0], next)
    } else if ((m = /^=>/.exec(rest)) !== null) html = span('kw', m[0])
    else { plain += code[i]; i++; continue }
    flush()
    out += html
    i += m[0].length
  }
  flush()
  return out
}

function templateString(s) {
  let out = ''
  let i = 0
  let text = ''
  while (i < s.length) {
    if (s[i] === '$' && s[i + 1] === '{') {
      let depth = 1
      let j = i + 2
      while (j < s.length && depth > 0) { if (s[j] === '{') depth++; else if (s[j] === '}') depth--; j++ }
      out += span('str', text) + span('punct', '${') + highlightJs(s.slice(i + 2, j - 1)) + span('punct', '}')
      text = ''
      i = j
      continue
    }
    text += s[i]
    i++
  }
  return out + span('str', text)
}

export function highlightCss(code) {
  return run(code, [
    [/\/\*[\s\S]*?\*\//, 'com'],
    [/\/\/[^\n]*/, 'com'],
    [/'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"/, 'str'],
    [/@[\w-]+/, 'kw'],
    [/--[\w-]+/, 'prop'],
    [/[\w-]+(?=\s*:[^:{};]*[;}])/, 'prop'],
    [/#[0-9a-fA-F]{3,8}\b/, 'num'],
    [/-?\d*\.?\d+(?:px|rem|em|%|vh|vw|s|ms|deg|fr|ch)?\b/, 'num'],
    [/\$[\w-]+/, 'fn'],
    [/:{1,2}[\w-]+(?:\([^)]*\))?/, 'fn'],
    [/[.#][\w-]+/, 'type'],
    [/[{}();,]/, 'punct'],
  ])
}

export function highlightBash(code) {
  return code.split('\n').map(line => {
    let first = true
    return run(line, [
      [/#[^\n]*/, 'com'],
      [/'[^']*'|"(?:\\.|[^"\\])*"/, 'str'],
      [/--?[\w-]+/, 'attr'],
      [/[$>]\s/, 'punct'],
      [/[|&;]+/, 'op'],
      [/[\w./@:-]+/, m => { const out = first ? span('fn', m) : escapeHtml(m); first = false; return out }],
    ])
  }).join('\n')
}

export function highlightJson(code) {
  return run(code, [
    [/"(?:\\.|[^"\\])*"(?=\s*:)/, 'prop'],
    [/"(?:\\.|[^"\\])*"/, 'str'],
    [/\b(?:true|false|null)\b/, 'lit'],
    [/-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/i, 'num'],
    [/[{}[\],:]/, 'punct'],
  ])
}

const SQL_KW = /\b(?:SELECT|FROM|WHERE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|IF|NOT|EXISTS|PRIMARY|KEY|INTEGER|TEXT|NULL|DEFAULT|UNIQUE|ORDER|BY|DESC|ASC|LIMIT|AND|OR|AS|AUTOINCREMENT|REFERENCES|INDEX|ON|ALTER|ADD|COLUMN|JOIN|LEFT|GROUP|BEGIN|COMMIT|COLLATE|NOCASE|BOOLEAN|TIMESTAMP|SERIAL|VARCHAR)\b/i

export function highlightSql(code) {
  return run(code, [[/--[^\n]*/, 'com'], [/'(?:''|[^'])*'/, 'str'], [SQL_KW, 'kw'], [/\b\d+\b/, 'num'], [/[(),;*=?]/, 'punct']])
}

// ---------------------------------------------------------------- .axl / HTML
const DIRECTIVE = /^(?:on:|bind:|class:|style:|let:|unsafe:|:)/
const CONTROL_TAGS = new Set(['if', 'else', 'else-if', 'for', 'empty', 'await', 'pending', 'then', 'catch', 'slot', 'fill', 'template', 'script', 'style', 'config'])

function attrValue(name, raw) {
  // raw includes the quotes
  const quote = raw[0]
  const inner = raw.slice(1, -1)
  const isExpr = DIRECTIVE.test(name) || ['condition', 'each', 'key', 'resource'].includes(name)
  if (!isExpr) return span('str', raw)
  const body = name === 'each' ? inner.replace(/^(.*?)\s+in\s+/, (_m, vars) => `\u0000${vars}\u0001`) : inner
  if (name === 'each' && body.includes('\u0000')) {
    const [, vars, rest] = /\u0000(.*)\u0001(.*)/s.exec(body)
    return span('punct', quote) + highlightJs(vars) + ' ' + span('kw', 'in') + ' ' + highlightJs(rest) + span('punct', quote)
  }
  return span('punct', quote) + highlightJs(inner) + span('punct', quote)
}

function highlightTag(tag) {
  const m = /^<(\/?)([\w.:-]+)([\s\S]*?)(\/?)>$/.exec(tag)
  if (m === null) return escapeHtml(tag)
  const [, slash, name, attrs, self] = m
  const cls = /^[A-Z]/.test(name) ? 'type' : CONTROL_TAGS.has(name) ? 'ctl' : 'tag'
  let out = span('punct', '<' + slash) + span(cls, name)
  out += attrs.replace(/([^\s=]+)(\s*=\s*)?("[^"]*"|'[^']*')?|(\s+)/g, (whole, an, eq, val, ws) => {
    if (ws !== undefined) return ws
    if (an === undefined) return escapeHtml(whole)
    const attrCls = DIRECTIVE.test(an) ? 'dir' : 'attr'
    return span(attrCls, an) + (eq !== undefined ? span('punct', eq) : '') + (val !== undefined ? attrValue(an, val) : '')
  })
  return out + span('punct', self + '>')
}

export function highlightAxelon(code) {
  let out = ''
  let i = 0
  while (i < code.length) {
    const rest = code.slice(i)
    if (rest.startsWith('<!--')) {
      const end = rest.indexOf('-->')
      const len = end === -1 ? rest.length : end + 3
      out += span('com', rest.slice(0, len))
      i += len
      continue
    }
    if (rest.startsWith('{{')) {
      const end = rest.indexOf('}}')
      const len = end === -1 ? rest.length : end + 2
      out += span('punct', '{{') + highlightJs(rest.slice(2, len - 2)) + span('punct', '}}')
      i += len
      continue
    }
    const tag = /^<\/?[A-Za-z][\w.:-]*(?:\s+(?:[^\s"'>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'))?)|\s*)*\/?>/.exec(rest)
    if (tag !== null) {
      const t = tag[0]
      out += highlightTag(t)
      i += t.length
      // section bodies
      const open = /^<(script|style|config)\b([^>]*)>$/.exec(t)
      if (open !== null) {
        const closeAt = code.indexOf(`</${open[1]}>`, i)
        const body = code.slice(i, closeAt === -1 ? code.length : closeAt)
        const lang = open[2]
        out += open[1] === 'script' ? highlightJs(body) : open[1] === 'style' ? highlightCss(body) : /lang="scss"/.test(lang) ? highlightCss(body) : highlightJson(body)
        i += body.length
      }
      continue
    }
    out += escapeHtml(code[i])
    i++
  }
  return out
}

export function highlight(code, lang) {
  switch (lang) {
    case 'axl': case 'html': case 'xml': case 'svelte': case 'vue': return highlightAxelon(code)
    case 'js': case 'mjs': case 'ts': case 'javascript': case 'typescript': case 'jsx': case 'tsx': return highlightJs(code)
    case 'css': case 'scss': return highlightCss(code)
    case 'bash': case 'sh': case 'shell': case 'terminal': return highlightBash(code)
    case 'json': case 'jsonc': return highlightJson(code)
    case 'sql': return highlightSql(code)
    default: return escapeHtml(code)
  }
}
