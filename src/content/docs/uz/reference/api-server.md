---
title: "@axelon/server API"
description: Server tomonidagi barcha eksportlar — HttpError, Context, validatsiya, sessiyalar, parollar, CORS, rate limit, jobs va yordamchilar.
---

```js
import { HttpError, v, validateJson, sessions, getSession } from '@axelon/server'
```

Bu paket faqat server kodida (`load()`, `src/api`, `src/server`, config) ishlatiladi; brauzer bundle'iga kirmaydi.

## Xatolar

| | |
|---|---|
| `new HttpError(status, xabar, { code?, details? })` | Kutilgan xato: 4xx — xabar mijozga ko'rinadi, 5xx — yashiriladi |

## Context (`ctx`)

| A'zo | |
|---|---|
| `method`, `path`, `url`, `query`, `params`, `id`, `ip`, `signal`, `state` | So'rov |
| `req`, `res` | Node'ning asl `IncomingMessage` / `ServerResponse` |
| `readJson()`, `readText()`, `readForm()` | Tana (limitlar bilan; JSON'da `__proto__` tashlanadi) |
| `cookie(nom)`, `setCookie(nom, qiymat, opts)` | Cookie (default HttpOnly, Secure, SameSite=Lax) |
| `header(nom, qiymat)`, `status(kod)` | Javob sozlash (zanjir) |
| `json(data, status?)`, `text()`, `html()`, `send(body, type, status?)` | Javob |
| `redirect(url, status = 302, { external? })` | Faqat shu sayt ichida (aks holda `external: true`) |
| `sent` | Javob yuborilganmi |

## Validatsiya

`v.string()`, `v.number()`, `v.boolean()`, `v.enum(...)`, `v.array(s, max)`, `v.object({...})` · `.optional()`, `.nullable()`, `.default()`, `.refine()` · `validateJson(ctx, s)`, `validateForm(ctx, s)`, `validateQuery(ctx, s)` → 422. [Batafsil](/docs/data/validation).

## Xavfsizlik

| | |
|---|---|
| `sessions({ secret, store?, maxAge?, idleTimeout?, cookieName?, sameSite? })` · `getSession(ctx)` | [Sessiyalar](/docs/server/sessions) |
| `memoryStore()`, `redisStore(client, { prefix })` | Sessiya store'lari |
| `hashPassword(p)`, `verifyPassword(p, hash)` → `{ valid, needsRehash }` | scrypt |
| `sign(qiymat, secret)`, `unsign(imzolangan, secret)` | HMAC-SHA256 imzo |
| `safeEqual(a, b)`, `randomToken(bayt = 32)` | Doimiy vaqtli solishtirish, tasodifiy token |
| `cors({ origins, credentials?, methods?, headers?, maxAge? })` | [CORS](/docs/server/cors) |
| `csrf({ allowedOrigins? })` | Axelon serverida allaqachon yoqilgan |
| `rateLimit({ windowMs, max, key?, store? })`, `redisRateLimitStore(client)` | Tezlik chegarasi |
| `hostGuard(hosts)`, `isSafeRedirect(url)` | Host ro'yxati, xavfsiz yo'naltirish |

## Fon vazifalari

`Job` turi (`{ name, every, run, immediate?, timeout? }`), `startJobs(jobs, onError)`, `parseInterval('5m')`. [Batafsil](/docs/server/jobs).

## Past darajali

`createApp(options)` (o'z HTTP serveringiz), `serveStatic(root, opts)`, `applySecurityHeaders`, `parseRange`. Oddiy Axelon loyihasida kerak emas — `axelon start` bularni o'zi ulaydi.
