---
title: API marshrutlari
description: src/api papkasidagi fayllar — GET/POST/PUT/PATCH/DELETE handler'lari, JSON javob, params, xatolar va CSRF.
---

![](/docs-img/api-route.svg "So'rov → middleware → handler → JSON javob")

`src/api` papkasidagi har bir `.js` (yoki `.ts`) fayl — `/api/…` manzilidagi endpoint. HTTP metod nomi bilan funksiya eksport qiling.

```js title="src/api/todos.js"
const todos = [{ id: 1, title: 'Hujjat yozish', done: false }]

// GET /api/todos
export function GET() {
  return todos
}

// POST /api/todos
export async function POST(ctx) {
  const { title } = await ctx.readJson()
  const todo = { id: todos.length + 1, title: String(title), done: false }
  todos.push(todo)
  ctx.status(201)
  return todo
}
```

Qaytarilgan qiymat avtomatik JSON bo'ladi. `undefined` qaytarsangiz — javobni o'zingiz yuborasiz (`ctx.text()`, `ctx.send()`…).

## Fayl → URL

| Fayl | URL |
|---|---|
| `src/api/health.js` | `/api/health` |
| `src/api/users/index.js` | `/api/users` |
| `src/api/users/[id].js` | `/api/users/:id` |
| `src/api/users/[id]/route.js` | `/api/users/:id` (papka uslubi) |
| `src/api/files/[...path].js` | `/api/files/*` |
| `src/api/(admin)/stats.js` | `/api/stats` (guruh) |

## Parametrlar

```js title="src/api/users/[id].js"
import { HttpError } from '@axelon/server'

export function GET(ctx) {
  const id = Number(ctx.params.id)
  if (!Number.isInteger(id)) throw new HttpError(400, 'id raqam bo‘lishi kerak')
  return { id, name: 'Ada' }
}

export function DELETE(ctx) {
  ctx.status(204).send('', 'text/plain')
}
```

## Context (ctx)

| | |
|---|---|
| `ctx.method`, `ctx.path`, `ctx.url`, `ctx.query` | So'rov ma'lumotlari |
| `ctx.params` | URL parametrlari |
| `ctx.readJson()` / `readForm()` / `readText()` | Tana (1 MB chegarasi bilan) |
| `ctx.cookie(nom)` / `ctx.setCookie(nom, qiymat, opts)` | Cookie |
| `ctx.header(nom, qiymat)` / `ctx.status(kod)` | Javob sarlavhasi va kodi |
| `ctx.json()` / `text()` / `html()` / `send()` | Javob yuborish |
| `ctx.redirect(url, kod)` | Yo'naltirish (faqat shu sayt ichida) |
| `ctx.ip`, `ctx.id`, `ctx.signal` | Mijoz IP, so'rov ID, bekor qilish signali |
| `ctx.req`, `ctx.res` | Node'ning asl obyektlari (oqimlar uchun) |

## Xatolar

`HttpError` tashlang — mijozga bir xil shakldagi JSON boradi:

```json
{ "error": { "status": 404, "code": "HTTP_404", "message": "Topilmadi", "requestId": "…" } }
```

- 4xx xabarlari mijozga ko'rinadi; 5xx da faqat `Internal Server Error` (tafsilot server logida).
- Eksport qilinmagan metod → `405` va `Allow` sarlavhasi avtomatik.
- `HEAD` so'rovlari `GET` handler'iga tushadi.

## CSRF himoyasi

`POST`, `PUT`, `PATCH`, `DELETE` so'rovlari **boshqa saytdan** kelsa (Origin mos kelmasa) — `403 CSRF`. Brauzerdagi `fetch` Origin'ni o'zi qo'shadi, shuning uchun sizning sahifangizdan so'rovlar ishlaydi. Tashqi mijozlar (mobil ilova, boshqa server) uchun [CORS](/docs/server/cors) va token autentifikatsiyasini sozlang.

## Brauzerdan chaqirish

```axl
<script>
import { state } from '@axelon/core'
const title = state('')
async function add() {
  const res = await fetch('/api/todos', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ title: title.value }) })
  if (res.ok) title.value = ''
}
</script>

<template>
  <form on:submit.prevent="add"><input bind:value="title.value" /><button>Qo'shish</button></form>
</template>
```

Kiruvchi ma'lumotni har doim [tekshiring](/docs/data/validation).
