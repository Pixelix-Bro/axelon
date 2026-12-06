---
title: Keshlash
description: HTTP kesh sarlavhalari, CachePolicy, ETag, @axelon/cache bilan server keshi, teglar va foydalanuvchi doirasi.
---

Keshlash uch qavatda bo'ladi — har birining o'z vositasi bor.

| Qavat | Vosita | Misol |
|---|---|---|
| Brauzer va CDN | `Cache-Control`, `ETag` | Statik fayllar, ochiq API |
| Server xotirasi | `@axelon/cache` | Og'ir hisob, tashqi API javobi |
| Brauzer HTTP mijozi | [PULSE](/docs/data/pulse) keshi | Takroriy GET'lar |

## Axelon nimani o'zi qiladi

| Resurs | Sarlavha |
|---|---|
| `/__axelon/client/assets/…` JS/CSS (hash'li nom) | `public, max-age=31536000, immutable` |
| SSG sahifalar | `public, max-age=0, must-revalidate` |
| SSR sahifalar va `load()` ma'lumoti | `private, no-store` |
| `public/` fayllari | `ETag` bilan, 304 va `Range` qo'llab-quvvatlanadi |

## API javobini keshlash

```js title="src/api/rates.js"
import { CachePolicy } from '@axelon/cache'

export async function GET(ctx) {
  ctx.header('cache-control', CachePolicy.publicShort(60, 300)) // CDN: 60 s yangi, 5 min eskirgan bilan
  return { usd: 12650, at: new Date().toISOString() }
}
```

| `CachePolicy` | Qiymat |
|---|---|
| `immutable` | Hash'li fayllar uchun — bir yil |
| `private` | Shaxsiy ma'lumot — keshlanmaydi |
| `publicShort(s, swr)` | Ochiq ma'lumot — umumiy keshlarda qisqa muddat |

## Server keshi: @axelon/cache

```js title="src/server/cache.js"
import { createCache } from '@axelon/cache'
export const cache = createCache({ namespace: 'app', maxEntries: 5000 })
```

```js title="src/api/products.js"
import { cache } from '../server/cache.js'

export async function GET(ctx) {
  const category = ctx.query.get('c') ?? 'all'
  return cache.remember(['products', category], () => loadProducts(category), {
    ttl: 60_000,
    staleWhileRevalidate: 300_000,
    tags: ['products'],
    scope: 'public',
  })
}

async function loadProducts(category) { return [{ id: 1, category }] }
```

| Imkoniyat | |
|---|---|
| Single-flight | Bir vaqtda 100 ta so'rov kelsa ham `loadProducts` bir marta chaqiriladi |
| Xatolar keshlanmaydi | Loader xato bersa, keyingi so'rov qayta urinadi |
| `staleWhileRevalidate` | Muddat o'tgach eski qiymat darhol beriladi, fonda yangilanadi |
| LRU | `maxEntries` / `maxBytes` dan oshsa eng eskisi o'chadi |

### Tozalash

```js
import { cache } from '../server/cache.js'
cache.invalidate({ tag: 'products' })                         // teg bo'yicha
cache.invalidate({ key: ['products', 'books'], scope: 'public' }) // bitta kalit
cache.invalidate({ all: true })
```

Ma'lumot o'zgarganda (POST/PUT/DELETE handler'larida) tegni tozalang.

### Shaxsiy ma'lumot — scope

Foydalanuvchiga tegishli qiymat **albatta** `scope` bilan saqlanadi, aks holda boshqa odamga ko'rinib qolishi mumkin:

```js
// await cache.remember(['cart'], loadCart, { ttl: 30_000, scope: { user: session.userId } })
```

`scope` har doim majburiy (`'public'` yoki `{ user }` / `{ tenant }`); berilmasa — `AXCA0101` xatosi. Shunday qilib "unutib qo'yish" imkonsiz.

::: note Bitta jarayon
Xotira keshi har bir server jarayoniga alohida. Bir nechta server bo'lsa, umumiy kesh uchun Redis bilan `createSharedCache(client)` ni ishlating.
:::

## Metrikalar

`cache.metrics` → `{ hits, misses, staleServed, evictions, invalidations, errors, entries, approxBytes }`.
