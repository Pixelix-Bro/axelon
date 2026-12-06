// Writes src/content/docs/uz/reference/errors.md from the live error registry in @axelon/shared,
// so the docs page can never drift from the codes the compiler and runtime really emit.
import { writeFileSync } from 'node:fs'
import { ERROR_CODES } from '@axelon/shared'

const GROUPS = [
  ['AXL1', 'Fayl tuzilishi va template parser'],
  ['AXL2', 'Ifodalar, skript va komponentlar'],
  ['AXL3', 'Direktivalar va ro‘yxatlar'],
  ['AXL4', 'Stillar'],
  ['AXL5', 'Konfiguratsiya va resurslar'],
  ['AXL6', 'Qulaylik va SEO ogohlantirishlari'],
  ['AXRT', 'Marshrutlash'],
  ['AXR', 'Runtime (brauzer va server)'],
  ['AXCA', 'Kesh'],
  ['AXSV', 'HTTP server'],
  ['AXCL', 'CLI va konfiguratsiya fayli'],
]
const cell = s => String(s).replace(/\|/g, '\\|').replace(/</g, '&lt;')
const codes = Object.entries(ERROR_CODES)
const used = new Set()
let body = ''
for (const [prefix, title] of GROUPS) {
  const rows = codes.filter(([c]) => c.startsWith(prefix) && !used.has(c) && !(prefix === 'AXR' && c.startsWith('AXRT')))
  if (rows.length === 0) continue
  body += `\n## ${prefix}… — ${title}\n\n| Kod | Daraja | Nomi | Tuzatish |\n|---|---|---|---|\n`
  for (const [c, info] of rows) { used.add(c); body += `| \`${c}\` | ${info.severity} | ${cell(info.title)} | ${cell(info.help)} |\n` }
}
const rest = codes.filter(([c]) => !used.has(c))
if (rest.length > 0) throw new Error(`error-codes.js: no group for ${rest.map(([c]) => c).join(', ')}`)

writeFileSync('src/content/docs/uz/reference/errors.md', `---
title: Xato kodlari
description: Axelon kompilyatori, runtime, router, kesh va serverning barcha ${codes.length} ta xato va ogohlantirish kodi — ma'nosi va tuzatish yo'li.
---

Har bir xato barqaror kod bilan keladi: \`AXL…\` — kompilyatsiya (fayl, qator va ustun bilan), \`AXR…\` — ishlash vaqti, \`AXRT…\` — marshrutlar, \`AXCA…\` — kesh, \`AXSV…\` — HTTP server, \`AXCL…\` — CLI.

\`\`\`text
src/routes/page.axl:12:5 error AXL2102: Unknown identifier in template
    {{ cuont.value }}
       ^^^^^
  help: Declare or import the binding in <script>.
\`\`\`

Bu sahifa \`@axelon/shared\` dagi registrdan avtomatik yaratiladi, shuning uchun kod bilan doim bir xil. Nom va maslahatlar terminalda chiqadigan inglizcha matn bilan bir xil qoldirilgan — ko'rgan xabaringizni shu yerdan qidirish oson bo'lsin.
${body}`)
console.log(`error codes page: ${codes.length} codes`)
