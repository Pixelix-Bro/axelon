---
title: PULSE ilg'or imkoniyatlar
description: Interceptor va middleware, navbat va rate limit, idempotentlik, stream, download, SSRF himoyasi va metrikalar.
---

## Interceptorlar

So'rov ketishidan oldin va javob kelgandan keyin ishlaydi:

```js
import { pulse } from '@axelon/pulse'

const api = pulse.create({ baseURL: '/api' })

api.interceptors.request.use(req => {
  const token = localStorage.getItem('token')
  if (token) req.headers['authorization'] = `Bearer ${token}`
  return req
})

api.interceptors.response.use(res => res, {
  onError: error => {
    if (error.status === 401) location.href = '/login'
    // hech narsa qaytarmasa — xato davom etadi; javob qaytarsa — xato "tuzatiladi"
  },
})
```

`use()` qaytargan raqam bilan olib tashlash: `api.interceptors.request.eject(id)`. Faqat ba'zi so'rovlar uchun: `{ when: req => req.url.pathname.startsWith('/api/admin') }`.

## Middleware

Butun quvurni o'raydi — vaqt o'lchash, log, mock:

```js
import { pulse } from '@axelon/pulse'
const api = pulse.create()
api.use(async (req, next) => {
  const t = performance.now()
  try { return await next(req) } finally { console.debug(req.method, req.url.pathname, Math.round(performance.now() - t), 'ms') }
})
```

## Navbat va tezlik chegarasi

Tashqi API sekundiga 5 ta so'rovga ruxsat bersa:

```js
import { pulse } from '@axelon/pulse'
const github = pulse.create({
  baseURL: 'https://api.github.com',
  queue: { concurrency: 4, rate: { limit: 5, interval: 1000 }, maxQueue: 500 },
})
await github.get('/repos/nodejs/node', { priority: 'high' })
```

Navbat to'lsa — `kind: 'queue'` xatosi (xotira cheksiz o'smaydi).

## Idempotentlik — POST'ni xavfsiz qayta urinish

`POST` odatda qayta urinilmaydi (ikki marta buyurtma bo'lmasin). `idempotencyKey: true` bilan har urinishda bir xil `Idempotency-Key` sarlavhasi yuboriladi va qayta urinish yoqiladi — server shu kalit bo'yicha takrorni aniqlaydi:

```js
import { pulse } from '@axelon/pulse'
await pulse.post('/api/payments', { amount: 50000 }, { idempotencyKey: true, retry: 3 })
```

## Yuklab olish va stream

```js
import { pulse } from '@axelon/pulse'

const { data, filename } = await pulse.download('/api/reports/2026.pdf', {
  onDownloadProgress: p => console.log(p.ratio),
  maxResponseSize: 50 * 1024 * 1024,
})

const res = await pulse.stream('/api/logs')
const reader = res.data.getReader()
for (;;) {
  const { done, value } = await reader.read()
  if (done) break
  console.log(value.length)
}
```

## Serverda SSRF himoyasi

Serverda foydalanuvchi bergan URL'ni so'rash xavfli (`http://169.254.169.254/` — bulut metadata). PULSE serverda **ichki manzillarni avtomatik bloklaydi**: loopback, xususiy tarmoqlar, link-local, metadata — DNS qaytargan har bir manzil ulanish paytida tekshiriladi. `baseURL` va `ssrf: { allowHosts: [...] }` dagi hostlar ishonchli.

## Maxfiy ma'lumotlar

Xato xabarlari, `toJSON()`, trace va debug loglarida `authorization`, `cookie`, `token`, `password`, `api_key` qiymatlari va URL'dagi `user:pass@` **avtomatik yashiriladi**.

## Metrikalar

```js
import { pulse } from '@axelon/pulse'
const m = pulse.metrics()
console.log(m) // so'rovlar, xatolar turi bo'yicha, kesh hit rate, p50/p95 davomiylik, navbat
```

`trace: e => …` — har bir bosqich hodisasi; `debug: true` — konsolga log.

## O'lchovlar

20 000 ta kichik JSON GET (64 parallel, keep-alive, Node 22): PULSE ≈ 10 800 so'rov/s, Node'ning ichki `fetch` ≈ 9 300, qo'lda yozilgan `node:http` ≈ 22 000. Raqamlar mashinaga bog'liq; farq — xavfsizlik va imkoniyatlar narxi.
