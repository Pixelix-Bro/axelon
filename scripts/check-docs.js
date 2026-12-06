// Compiles every ```axl example in the docs with the real Axelon compiler.
//   node scripts/check-docs.js
// Blocks marked ```axl bad must fail, ```axl warn must warn; template-only fragments may use names declared elsewhere (AXL2102/AXL2104 ignored).
// Also checks that every internal /docs link points to an existing page and every image exists.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join, relative, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { compile, formatDiagnostic } from '@axelon/compiler'
import { allPaths } from '../src/server/docs.js'

const site = join(dirname(fileURLToPath(import.meta.url)), '..')
const root = join(site, 'src', 'content', 'docs')
const walk = d => readdirSync(d).flatMap(n => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.md') ? [p] : [] })
const pages = new Set(allPaths().map(p => (p === '' ? '/docs' : `/docs/${p}`)))
let blocks = 0, failures = 0

for (const file of walk(root)) {
  const md = readFileSync(file, 'utf8')
  const rel = relative(site, file)
  for (const m of md.matchAll(/^([ \t]*)```axl([^\n]*)\n([\s\S]*?)\n\1```/gm)) {
    blocks++
    const meta = m[2], src = m[3].replace(new RegExp(`^${m[1]}`, 'gm'), '')
    const bad = /\bbad\b/.test(meta)
    const warn = /\bwarn\b/.test(meta)
    const fragment = !/<script/.test(src)
    const line = md.slice(0, m.index).split('\n').length
    const r = compile(src, { filename: 'src/components/Example.axl', dev: true })
    // AXL4001 = <style lang="scss"> without sass installed here: the doc example is valid, this machine just lacks the preprocessor
    const errors = r.diagnostics.filter(d => d.severity === 'error' && !(fragment && /AXL210[24]/.test(d.code)) && d.code !== 'AXL4001')
    if (bad && errors.length === 0 && r.ok) { failures++; console.log(`✖ ${rel}:${line} — marked "bad" but compiles`) }
    if (warn && !r.diagnostics.some(d => d.severity === 'warning')) { failures++; console.log(`✖ ${rel}:${line} — marked "warn" but no warning`) }
    if (!bad && errors.length > 0) { failures++; console.log(`✖ ${rel}:${line}\n  ${errors.map(formatDiagnostic).join('\n  ').split('\n').join('\n  ')}`) }
  }
  for (const l of md.matchAll(/\]\((\/docs(?:\/[^)#\s]*)?)(?=[)#])/g)) {
    const target = l[1].replace(/\/$/, '')
    if (!pages.has(target)) { failures++; console.log(`✖ ${rel}: link to missing page ${l[1]}`) }
  }
  for (const img of md.matchAll(/!\[[^\]]*\]\((\/[^)\s]+)/g)) {
    if (!existsSync(join(site, 'public', img[1]))) { failures++; console.log(`✖ ${rel}: missing image ${img[1]}`) }
  }
}
console.log(`${failures === 0 ? '✔' : '✖'} ${blocks} examples, ${failures} problem(s)`)
process.exit(failures === 0 ? 0 : 1)
