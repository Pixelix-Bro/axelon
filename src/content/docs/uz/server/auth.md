---
title: Autentifikatsiya
description: Ro'yxatdan o'tish, kirish, chiqish va joriy foydalanuvchi — sessiya, scrypt parol xeshlash, validatsiya va himoyalangan sahifalar.
---

Axelon'da tashqi auth kutubxonasi shart emas: sessiya, parol xeshlash, validatsiya va rate limit tayyor. `npm create axelon@latest -- --features auth` aynan shu sahifadagi kodni yaratadi.

## 1. Sessiya middleware

```js title="src/server/middleware.js"
import { rateLimit, sessions } from '@axelon/server'

const secret = process.env.AXELON_SECRET
if (secret === undefined || secret.length < 32) throw new Error('AXELON_SECRET is missing (see .env)')

const authLimiter = rateLimit({ windowMs: 60_000, max: 10 })

export default [
  sessions({ secret, idleTimeout: 2 * 60 * 60 * 1000 }),
  (ctx, next) => (ctx.path.startsWith('/api/auth/') ? authLimiter(ctx, next) : next()),
]
```

## 2. Auth mantiqi

```js title="src/server/auth.js"
import { getSession, hashPassword, verifyPassword, HttpError, v } from '@axelon/server'
import { users } from './db.js'

export const Credentials = v.object({
  email: v.string().trim().email().max(254),
  password: v.string().min(8, 'Parol kamida 8 belgi').max(128),
})

// "bunday email yo'q" ham "parol noto'g'ri" kabi sekin bo'lsin — foydalanuvchilarni aniqlab bo'lmasin
const dummyHash = hashPassword('not-a-real-password-' + Math.random())

export async function register(ctx, email, password) {
  if (await users.findByEmail(email)) throw new HttpError(409, 'Bu email bilan hisob mavjud')
  const id = await users.create(email, await hashPassword(password))
  const session = getSession(ctx)
  await session.regenerate() // yangi sessiya ID — "fixation" hujumidan himoya
  session.set('userId', id)
  return { id, email }
}

export async function login(ctx, email, password) {
  const user = await users.findByEmail(email)
  const { valid } = await verifyPassword(password, user?.passwordHash ?? (await dummyHash))
  if (!user || !valid) throw new HttpError(401, 'Email yoki parol noto‘g‘ri')
  const session = getSession(ctx)
  await session.regenerate()
  session.set('userId', user.id)
  return { id: user.id, email: user.email }
}

export async function currentUser(ctx) {
  const id = getSession(ctx).get('userId')
  if (id === undefined) return null
  const user = await users.findById(id)
  return user ? { id: user.id, email: user.email } : null
}
```

## 3. API marshrutlari

```js title="src/api/auth/login.js"
import { validateJson } from '@axelon/server'
import { Credentials, login } from '../../server/auth.js'

export async function POST(ctx) {
  const { email, password } = await validateJson(ctx, Credentials)
  return { user: await login(ctx, email, password) }
}
```

```js title="src/api/auth/logout.js"
import { getSession } from '@axelon/server'

export async function POST(ctx) {
  await getSession(ctx).destroy()
  return { ok: true }
}
```

```js title="src/api/auth/me.js"
import { currentUser } from '../../server/auth.js'

export async function GET(ctx) {
  ctx.header('cache-control', 'private, no-store')
  return { user: await currentUser(ctx) }
}
```

## 4. Himoyalangan sahifa

```axl title="src/routes/dashboard/page.axl"
<script>
import { currentUser } from '../../server/auth.js'

export async function load({ ctx, url }) {
  const user = await currentUser(ctx)
  if (user === null) {
    ctx.redirect('/login?next=' + encodeURIComponent(url.pathname))
    return null
  }
  return { title: 'Panel', user }
}

const props = defineProps({ data: undefined })
</script>

<template>
  <h1>Salom, {{ props.data.user.email }}</h1>
</template>
```

`load()` serverda ishlagani uchun `src/server/auth.js` ni to'g'ridan-to'g'ri import qilish xavfsiz — u brauzer bundle'iga tushmaydi.

## Nima tayyor

| Himoya | Qanday |
|---|---|
| Parol xeshi | scrypt N=2¹⁷, r=8, p=1 (OWASP), tasodifiy salt, NFKC, doimiy vaqtli solishtirish |
| Parametrlar o'zgarsa | `verifyPassword` → `needsRehash: true` — kirishda qayta xeshlang |
| Brute force | `/api/auth/*` uchun 10 so'rov/daqiqa |
| Sessiya o'g'irlash | HttpOnly, Secure, SameSite=Lax cookie; ma'lumot serverda |
| Fixation | Kirishda `regenerate()` |
| CSRF | Har bir POST uchun avtomatik |
| Foydalanuvchini aniqlash | Bir xil xabar va bir xil vaqt |

## Ruxsatlar (authorization)

Autentifikatsiya — "kim?". Ruxsat — "nima qila oladi?". Har bir API'da ma'lumot **egasini** tekshiring:

```js
// const note = await notes.find(ctx.params.id)
// if (note === null || note.userId !== getSession(ctx).get('userId')) throw new HttpError(404, 'Topilmadi')
```

Boshqa odamning yozuviga 403 emas, 404 qaytarish — uning mavjudligini ham oshkor qilmaydi.
