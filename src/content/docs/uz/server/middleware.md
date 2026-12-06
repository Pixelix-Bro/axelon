---
title: Middleware
description: src/server/middleware.js — har bir so'rov uchun ishlaydigan funksiyalar, ishlash tartibi, ctx.state va namunalar.
---

![](/docs-img/request-lifecycle.svg "So'rov yo'li: himoya qatlami → sizning middleware → API yoki sahifa")

Middleware — so'rov API yoki sahifaga yetib borishidan **oldin** (va javobdan keyin) ishlaydigan funksiya. Ular `src/server/middleware.js` dan eksport qilinadi.

```js title="src/server/middleware.js"
export default [
  // 1. so'rov vaqtini o'lchash
  async (ctx, next) => {
    const start = performance.now()
    await next()
    console.log(`${ctx.method} ${ctx.path} ${Math.round(performance.now() - start)}ms`)
  },
  // 2. /admin ni yopish
  async (ctx, next) => {
    if (ctx.path.startsWith('/admin') && ctx.cookie('role') !== 'admin') {
      ctx.redirect('/login')
      return
    }
    await next()
  },
]
```

Bitta funksiya yoki massiv eksport qilish mumkin. Fayl faqat serverda ishlaydi va brauzerga hech qachon yuborilmaydi.

## Imzo

```js
async function middleware(ctx, next) {
  // oldin
  await next()   // keyingi middleware → … → API / sahifa
  // keyin
}
```

- `next()` ni chaqirmasangiz, zanjir to'xtaydi — javobni o'zingiz yuborishingiz kerak (`ctx.json`, `ctx.redirect`…).
- Xato tashlasangiz (`throw new HttpError(403, '…')`) — odatiy xato javobi.

## Ishlash tartibi

| # | Qatlam | Kim |
|---|---|---|
| 1 | Xavfsizlik sarlavhalari, Host tekshiruvi | Axelon |
| 2 | `/about/` → `/about`, config `headers` va `redirects` | Axelon |
| 3 | Ilovalar uchun CORS, CSRF | Axelon |
| 4 | Plugin'lar (`server(app)`) | Plugin |
| 5 | Rate limit (`/api` va sahifa ma'lumoti) | Axelon |
| 6 | **`src/server/middleware.js`** | Siz |
| 7 | API marshrut yoki sahifa (`load()` + render) | Siz |

Ya'ni sizning middleware'ingiz ishlaganda Host, CSRF va rate limit allaqachon tekshirilgan.

## ctx.state — so'rov ichida ma'lumot uzatish

```js title="src/server/middleware.js"
import { getSession } from '@axelon/server'

export default async (ctx, next) => {
  const userId = getSession(ctx).get('userId')
  ctx.state.set('userId', userId ?? null)
  await next()
}
```

Keyin API yoki `load()` da: `ctx.state.get('userId')`. `ctx.state` — har bir so'rov uchun alohida `Map`.

::: warning sessions() birinchi bo'lsin
`getSession(ctx)` ishlatadigan middleware'lardan oldin massivda `sessions({ secret })` turishi kerak ([Sessiyalar](/docs/server/sessions)).
:::

## Faqat ba'zi yo'llar uchun

```js
import { rateLimit } from '@axelon/server'
const strict = rateLimit({ windowMs: 60_000, max: 10 })

export default [
  (ctx, next) => (ctx.path.startsWith('/api/auth/') ? strict(ctx, next) : next()),
]
```

## Development'da

Faylni saqlaganingizda middleware qayta yuklanadi — serverni qayta ishga tushirish shart emas.
