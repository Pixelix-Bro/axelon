// Writes public/search-index.<locale>.json from the docs (run before dev/build/export: npm run content).
import { writeFileSync } from 'node:fs'
import { searchIndex, allPaths } from '../src/server/docs.js'
import { LOCALES } from '../src/locales.js'
import './error-codes.js' // reference/errors.md from the live registry

for (const locale of LOCALES) {
  const index = searchIndex(locale)
  writeFileSync(`public/search-index.${locale}.json`, JSON.stringify(index))
  console.log(`search index ${locale}: ${index.length}/${allPaths().length} pages, ${index.reduce((n, e) => n + e.h.length, 0)} sections`)
}
