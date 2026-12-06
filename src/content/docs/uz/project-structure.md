---
title: Loyiha tuzilishi
description: Yangi loyihadagi har bir papka va fayl nima uchun kerak, qaysi biri brauzerga boradi va qaysi biri faqat serverda qoladi.
---

## Minimal loyiha

Sukut bo'yicha yaratilgan loyiha juda kichik:

```txt
my-app/
├─ public/                 favicon.png, axelon-logo.webp
├─ src/
│  ├─ routes/
│  │  ├─ _layout.axl      har bir sahifani o'rab turadi (header, footer …)
│  │  └─ page.axl         "/" sahifasi
│  ├─ api/health.ts        API Routes tanlangan bo'lsa: GET /api/health
│  └─ styles/app.css       global stillar
├─ axelon.config.ts          sozlamalar (hammasi ixtiyoriy)
├─ .env                    maxfiy kalitlar (git'ga qo'shilmaydi)
└─ package.json
```

## To'liq loyiha

Fullstack loyihada (baza, autentifikatsiya, WebSocket va boshqalar tanlanganda) qo'shimcha fayllar paydo bo'ladi:

```txt
my-app/
├─ migrations/
│  └─ 001_init.sql         SQL migratsiyalar: npm run db:migrate
├─ public/                 statik fayllar: /favicon.png, /robots.txt …
├─ src/
│  ├─ routes/              sahifalar (papka = URL)
│  │  ├─ _layout.axl
│  │  ├─ page.axl         /
│  │  ├─ not-found.axl    404 sahifa
│  │  └─ login/page.axl   /login
│  ├─ components/          qayta ishlatiladigan komponentlar
│  ├─ api/                 API marshrutlar (faqat serverda)
│  │  ├─ notes.ts          GET/POST /api/notes
│  │  └─ auth/login.ts     POST /api/auth/login
│  ├─ server/              server kodi (brauzerga hech qachon yuborilmaydi)
│  │  ├─ db.ts             ma'lumotlar bazasi
│  │  ├─ auth.ts           parol, sessiya
│  │  ├─ middleware.ts     har bir so'rov uchun middleware
│  │  ├─ websocket.ts      ws://…/ws
│  │  └─ jobs.ts           fon vazifalari
│  ├─ styles/app.css
│  └─ axelon-env.d.ts       TypeScript uchun tiplar (faqat TS loyihada)
├─ Dockerfile              Docker tanlangan bo'lsa
├─ vercel.json             Vercel uchun tayyor sozlama
├─ axelon.config.ts
├─ tsconfig.json           faqat TS loyihada
└─ package.json
```

## Maxsus papkalar

| Papka | Vazifasi | Brauzerga boradimi? |
|---|---|---|
| `src/routes/` | Sahifalar va layout'lar. Papka nomi URL bo'ladi | Ha (komponent kodi) |
| `src/components/` | Oddiy komponentlar — nomi va joyi erkin | Ha |
| `src/api/` | API marshrutlar: `GET`, `POST` … funksiyalari | **Yo'q** |
| `src/server/` | Baza, autentifikatsiya, middleware, WebSocket, fon vazifalari | **Yo'q** |
| `src/styles/` | Global CSS. `app.css` (yoki `app.scss`) avtomatik ulanadi | Ha (CSS) |
| `public/` | Fayllar o'zgarishsiz beriladi: `public/logo.svg` → `/logo.svg` | Ha |
| `migrations/` | `001_….sql`, `002_….sql` — tartib bilan bajariladi | Yo'q |
| `.axelon/` | Build natijasi. Qo'lda o'zgartirilmaydi, git'ga qo'shilmaydi | — |

::: danger Server kodi brauzerga bormaydi
`src/server/` va `src/api/` ichidagi kod hamda `load()`, `entries()` funksiyalari brauzer to'plamidan olib tashlanadi. Komponent ichida `node:*`, `@axelon/server` yoki `/server/` yo'lidan import qilingan modullar ham olib tashlanadi. Maxfiy kalitlar va baza so'rovlarini aynan shu joylarda saqlang.
:::

## Maxsus fayllar

| Fayl | Vazifasi |
|---|---|
| `src/routes/**/page.axl` | Sahifa. Joylashgan papkasi URL'ni belgilaydi |
| `src/routes/**/_layout.axl` | Shu papka va ichidagi hamma sahifani o'raydi (`layout.axl` ham bo'ladi) |
| `src/routes/not-found.axl` | 404 sahifa (`_404.axl` ham bo'ladi) |
| `src/server/middleware.ts` | `export default [mw1, mw2]` — har bir so'rov uchun |
| `src/server/websocket.ts` | `export function connection(socket)` — `/ws` manzili |
| `src/server/jobs.ts` | `export default [{ name, every, run }]` — fon vazifalari |
| `axelon.config.ts` | Loyiha sozlamalari ([Konfiguratsiya](/docs/reference/config)) |
| `.env` | `AXELON_SECRET`, `DATABASE_URL` va boshqa maxfiy qiymatlar |

## Fayl nomlari bo'yicha qoidalar

- `page.axl` yonidagi boshqa `.axl` fayllar sahifa **emas**, shu sahifaning shaxsiy komponentlari. Masalan, `src/routes/users/[id]/UserCard.axl`.
- Nomi `_` bilan boshlanadigan fayllar ham sahifa bo'lmaydi (`_layout.axl`, `_helpers.axl`).
- Komponent fayllari odatda `PascalCase.axl` deb nomlanadi: `Button.axl`, `UserCard.axl`.

## Konfiguratsiya fayli

`axelon.config.ts` (JavaScript loyihada `axelon.config.mjs`) — ixtiyoriy. Unda sayt nomi, SEO, render rejimi, redirect'lar va boshqa sozlamalar bo'ladi:

```ts title="axelon.config.ts"
import { defineConfig } from '@axelon/cli/config'

export default defineConfig({
  title: 'Mening ilovam',
  description: 'Qisqa tavsif — qidiruv tizimlari uchun.',
  siteUrl: 'https://example.com',
})
```

Barcha sozlamalar: [Konfiguratsiya ma'lumotnomasi](/docs/reference/config).
