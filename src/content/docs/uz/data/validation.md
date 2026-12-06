---
title: Validatsiya
description: v sxemalari — string, number, boolean, enum, array, object; validateJson, validateQuery, validateForm va 422 javoblari.
---

Serverga kelgan har qanday ma'lumot ishonchsiz. `@axelon/server` ichida kichik, bog'liqliksiz validatsiya kutubxonasi bor.

```js title="src/api/signup.js"
import { v, validateJson } from '@axelon/server'

const Body = v.object({
  name: v.string().trim().min(2, 'Ism kamida 2 harf'),
  email: v.string().trim().email('Email noto‘g‘ri'),
  age: v.number().int().min(16).optional(),
  plan: v.enum('free', 'pro').default('free'),
})

export async function POST(ctx) {
  const body = await validateJson(ctx, Body) // xato bo'lsa — 422
  return { ok: true, user: body }
}
```

`{ "name": "Ada ", "email": "ada@ex.com" }` → `{ name: 'Ada', email: 'ada@ex.com', plan: 'free' }`.

Xato bo'lsa javob **422** va har bir maydon uchun sabab:

```json
{ "error": { "status": 422, "code": "VALIDATION", "message": "Validation failed",
  "details": { "issues": [
    { "path": "name", "message": "Ism kamida 2 harf" },
    { "path": "email", "message": "Email noto‘g‘ri" },
    { "path": "extra", "message": "Unknown field" } ] } } }
```

## Turlar

| Sxema | Metodlar |
|---|---|
| `v.string()` | `.trim()` `.min(n)` `.max(n)` `.nonempty()` `.email()` `.url()` `.pattern(re)` |
| `v.number()` | `.int()` `.min(n)` `.max(n)` `.coerce()` (matnni raqamga) |
| `v.boolean()` | — |
| `v.enum('a', 'b')` | Faqat shu qiymatlar |
| `v.array(sxema, maks)` | `.min(n)`; maks default 1000 element |
| `v.object({...})` | Noma'lum maydonlar — xato; `.passthroughUnknown()` bilan ruxsat |

Hammasida: `.optional()`, `.nullable()`, `.default(qiymat)`, `.refine(fn, xabar)`.

```js
import { v } from '@axelon/server'
const Password = v.string().min(8).refine(s => /\d/.test(s), 'Kamida bitta raqam')
```

## Uch yordamchi

| Funksiya | Manba |
|---|---|
| `validateJson(ctx, sxema)` | JSON tana |
| `validateForm(ctx, sxema)` | `application/x-www-form-urlencoded` forma |
| `validateQuery(ctx, sxema)` | `?page=2&sort=new` — raqamlar uchun `.coerce()` |

```js
import { v, validateQuery } from '@axelon/server'
const Q = v.object({ page: v.number().coerce().int().min(1).default(1), q: v.string().max(100).optional() })
export function GET(ctx) {
  const { page, q } = validateQuery(ctx, Q)
  return { page, q }
}
```

## Qo'lda tekshirish

`sxema.parse(qiymat)` xato tashlamaydi: `{ ok: true, value }` yoki `{ ok: false, issues }`. `load()` ichida yoki brauzerda ishlatish mumkin.

## Brauzerda xatolarni ko'rsatish

```js
const res = await fetch('/api/signup', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(form) })
if (res.status === 422) {
  const { error } = await res.json()
  const byField = Object.fromEntries(error.details.issues.map(i => [i.path, i.message]))
  // byField.email → 'Email noto‘g‘ri'
}
```

To'liq misol: [Formalar](/docs/data/forms).
