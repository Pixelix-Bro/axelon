---
title: CORS
description: Boshqa domendagi ilovalarga API'ni ochish — cors() middleware, credentials, preflight va mobil ilovalar.
---

Standart holatda API'ingizni faqat **o'z saytingiz** chaqira oladi. Boshqa domendagi frontend, mobil ilova yoki hamkor sayt chaqirishi kerak bo'lsa — CORS.

```js title="src/server/middleware.js"
import { cors } from '@axelon/server'

const publicApi = cors({
  origins: ['https://admin.kulol.uz', 'https://partner.example.com'],
  credentials: true,               // cookie bilan
  methods: ['GET', 'POST'],
  headers: ['content-type', 'authorization'],
  maxAge: 600,                     // preflight keshi, soniya
})

export default [
  (ctx, next) => (ctx.path.startsWith('/api/public/') ? publicApi(ctx, next) : next()),
]
```

## Qoidalar

| | |
|---|---|
| `origins` | Aniq manzillar ro'yxati (`https://…`, portlari bilan). `'*'` — hammaga, lekin faqat cookie'siz |
| `'*'` + `credentials: true` | Server **ishga tushmaydi** — bu xavfli kombinatsiya |
| Ro'yxatda yo'q origin preflight yuborsa | `403` |
| `Vary: Origin` | Har doim qo'yiladi — CDN javoblarni aralashtirmaydi |

## CSRF bilan munosabati

CORS — brauzer **javobni o'qishiga** ruxsat. CSRF — boshqa saytdan **yozish so'rovini** bloklash. Ikkalasi alohida. Boshqa domendan POST kerak bo'lsa, ikki yo'l bor:

1. Cookie o'rniga token (`Authorization: Bearer …`) — CSRF hujumi cookie'ga tayanadi, token esa avtomatik yuborilmaydi.
2. `apps.origins` ni config'da ko'rsatish — Axelon ularga CORS va CSRF ruxsatini o'zi beradi (mobil/desktop ilovalar uchun).

```js title="axelon.config.mjs"
import { defineConfig } from '@axelon/cli/config'

export default defineConfig({
  apps: { server: 'https://kulol.uz', origins: ['https://admin.kulol.uz'] },
})
```

Capacitor (`capacitor://localhost`, `https://localhost`) va Tauri origin'lari avtomatik qo'shiladi. Batafsil: [Ilova ↔ server](/docs/platforms/app-server).

## Ochiq ma'lumot API'si

Hech qanday shaxsiy ma'lumot bo'lmasa (valyuta kurslari, ochiq katalog):

```js
import { cors } from '@axelon/server'
export const openData = cors({ origins: '*', methods: ['GET'] })
```
