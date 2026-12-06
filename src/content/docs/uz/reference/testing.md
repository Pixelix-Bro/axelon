---
title: Testlash
description: @axelon/cli/testing — komponentni HTML'ga render qilish, ilovani build qilib ishga tushirish, API va brauzer testlari.
---

`@axelon/cli/testing` istalgan test runner bilan ishlaydi: Node'ning o'zidagi `node:test`, Vitest yoki Jest.

## Komponent testi

```js title="tests/card.test.js"
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { renderComponent } from '@axelon/cli/testing'

test('Card sarlavhani ko‘rsatadi va HTML’ni ekranlaydi', async () => {
  const html = await renderComponent('src/components/Card.axl', { props: { title: '<b>Salom</b>' } })
  assert.match(html, /&lt;b&gt;Salom&lt;\/b&gt;/)
})
```

`renderComponent(fayl | komponent, { props?, locale? })` — server render natijasi (HTML satr).

## Ilova testi (API va sahifalar)

```js title="tests/app.test.js"
import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import { testApp } from '@axelon/cli/testing'

const app = await testApp('.')       // bir marta build qiladi, bo'sh portda production rejimida ishga tushiradi
after(() => app.close())

test('health', async () => {
  const res = await app.fetch('/api/health')
  assert.equal(res.status, 200)
})

test('404 sahifa haqiqiy 404 qaytaradi', async () => {
  assert.equal((await app.fetch('/yoq-sahifa')).status, 404)
})

test('validatsiya 422 beradi', async () => {
  const res = await app.fetch('/api/signup', { method: 'POST', headers: { 'content-type': 'application/json', origin: app.url.replace(/\/$/, '') }, body: '{}' })
  assert.equal(res.status, 422)
})
```

| | |
|---|---|
| `testApp(root, { build? })` | `{ url, fetch(path, init), close() }` |
| `app.fetch` | Nisbiy URL; cookie saqlanmaydi — kerak bo'lsa o'zingiz uzating |
| POST so'rovlarida | `origin` sarlavhasini bering — aks holda CSRF 403 (bu himoya ishlayotganining belgisi) |

```bash
node --test tests/
```

## Brauzer testlari

Bosish, hydration, navigatsiya — Playwright bilan `testApp().url` ga qarshi:

```js title="tests/browser.test.js"
import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { testApp } from '@axelon/cli/testing'

const app = await testApp('.')
const browser = await chromium.launch()
after(async () => { await browser.close(); await app.close() })

test('hisoblagich ishlaydi', async () => {
  const page = await browser.newPage()
  await page.goto(app.url + 'counter')
  await page.waitForFunction(() => window.__AXELON__?.hydrateMs != null) // hydration tugadi
  await page.click('text=+')
  assert.equal(await page.textContent('output'), '1')
})
```

`window.__AXELON__.hydrateMs` — sahifa jonlangani belgisi. Axelon'ning o'zi 99 ta shunday E2E test bilan sinaladi.
