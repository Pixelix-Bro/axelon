---
title: Sessiyalar
description: sessions() middleware, getSession API, muddatlar, Redis store, kalit rotatsiyasi va mobil ilovalar uchun token.
---

`sessions()` — server tomonidagi sessiya: brauzerda faqat imzolangan tasodifiy ID, ma'lumot serverda.

```js title="src/server/middleware.js"
import { sessions } from '@axelon/server'

export default [
  sessions({ secret: process.env.AXELON_SECRET }),
]
```

## getSession

```js title="src/api/cart.js"
import { getSession } from '@axelon/server'

export function POST(ctx) {
  const session = getSession(ctx)
  const cart = session.get('cart') ?? []
  session.set('cart', [...cart, ctx.query.get('id')])
  return { count: cart.length + 1 }
}
```

| Metod | |
|---|---|
| `get(kalit)` / `set(kalit, qiymat)` / `delete(kalit)` | Ma'lumot (JSON'ga aylanadigan qiymatlar) |
| `regenerate()` | Yangi ID, ma'lumot o'sha — kirish va huquq o'zgarganda **majburiy** |
| `destroy()` | Sessiya va cookie'ni o'chirish (chiqish) |
| `id`, `isNew` | Joriy ID (yoki `null`), yangimi |

Anonim tashrif buyuruvchiga cookie **yozilmaydi** — faqat sessiyaga birinchi marta biror narsa yozilganda.

## Sozlamalar

| Sozlama | Default | |
|---|---|---|
| `secret` | — | Kamida 32 belgi; massiv — rotatsiya uchun |
| `maxAge` | 7 kun | Mutlaq umr |
| `idleTimeout` | 24 soat | Harakatsizlik muddati |
| `cookieName` | `__Host-sid` | `__Host-` — faqat HTTPS, faqat shu domen, `path=/` |
| `sameSite` | `Lax` | `Strict` — boshqa saytdan havola bilan kelganda ham cookie yuborilmaydi |
| `store` | Xotira | Bir nechta server bo'lsa — Redis |

## Redis

```js title="src/server/middleware.js"
import { createClient } from 'redis'
import { sessions, redisStore } from '@axelon/server'

const redis = createClient({ url: process.env.REDIS_URL })
await redis.connect()

export default [sessions({ secret: process.env.AXELON_SECRET, store: redisStore(redis, { prefix: 'sess:' }) })]
```

`redisStore` node-redis, ioredis va Upstash mijozlari bilan ishlaydi. Xotira store'i server qayta ishga tushganda tozalanadi.

## Kalit rotatsiyasi

```js
import { sessions } from '@axelon/server'
sessions({ secret: [process.env.AXELON_SECRET, process.env.AXELON_SECRET_OLD] })
```

Birinchi kalit bilan imzolanadi, hammasi bilan tekshiriladi. Eski kalitni `maxAge` o'tgach olib tashlang.

## Mobil va desktop ilovalar

iOS/Android webview'lari boshqa sayt cookie'larini saqlamaydi. Shuning uchun config'dagi `apps.origins` dan kelgan so'rovlar uchun sessiya `Authorization: Bearer <token>` sarlavhasini qabul qiladi va yangi tokenni `x-axelon-session` sarlavhasida qaytaradi. Oddiy sayt baribir HttpOnly cookie ishlatadi. Batafsil: [Ilova ↔ server](/docs/platforms/app-server).
