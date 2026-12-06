---
title: Ma'lumotlar bazasi
description: SQLite (Node ichida), PostgreSQL, MySQL va MongoDB bilan ishlash — ulanish, parametrli so'rovlar va load() / API'dan foydalanish.
---

Axelon ORM majburlamaydi: bazaga oddiy drayver bilan, `src/server/` dagi modul orqali ulanasiz. `create-axelon` tanlangan baza uchun tayyor modul yaratadi.

| Baza | Drayver | `DATABASE_URL` misoli | Holat |
|---|---|---|---|
| SQLite | `node:sqlite` (Node 22.13+, o'rnatish shart emas) | `file:data/app.db` | To'liq sinalgan |
| PostgreSQL | `pg` | `postgres://user:pass@host:5432/app` | Kod generatsiya qilinadi, jonli bazada sinalmagan |
| MySQL | `mysql2` | `mysql://user:pass@host:3306/app` | Kod generatsiya qilinadi, jonli bazada sinalmagan |
| MongoDB | `mongodb` | `mongodb://localhost:27017/app` | Kod generatsiya qilinadi, jonli bazada sinalmagan |

## SQLite misoli

```js title="src/server/db.js"
import { DatabaseSync } from 'node:sqlite'
import { mkdirSync } from 'node:fs'
import { dirname } from 'node:path'

const file = (process.env.DATABASE_URL ?? 'file:data/app.db').replace(/^file:/, '')
mkdirSync(dirname(file), { recursive: true })
const db = new DatabaseSync(file)
db.exec('PRAGMA journal_mode = WAL;')

// har bir so'rov parametrli — satrlarni qo'shib SQL yasash yo'q → SQL injection yo'q
export const notes = {
  async list() {
    return db.prepare('SELECT id, text, created_at AS createdAt FROM notes ORDER BY id DESC LIMIT 100').all()
  },
  async add(text) {
    return Number(db.prepare('INSERT INTO notes (text) VALUES (?)').run(text).lastInsertRowid)
  },
}
```

## API va sahifada

```js title="src/api/notes.js"
import { v, validateJson } from '@axelon/server'
import { notes } from '../server/db.js'

const Note = v.object({ text: v.string().trim().min(1).max(500) })

export async function GET() {
  return notes.list()
}

export async function POST(ctx) {
  const { text } = await validateJson(ctx, Note)
  ctx.status(201)
  return { id: await notes.add(text) }
}
```

```axl title="src/routes/notes/page.axl"
<script>
import { notes } from '../../server/db.js'

export async function load() {
  return { title: 'Eslatmalar', list: await notes.list() }
}

const props = defineProps({ data: undefined })
</script>

<template>
  <ul>
    <for each="n in props.data.list" key="n.id"><li>{{ n.text }}</li><empty><li>Hali yo'q</li></empty></for>
  </ul>
</template>
```

## PostgreSQL

```js title="src/server/db.js"
import pg from 'pg'

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 10 })

export const notes = {
  async list() {
    const { rows } = await pool.query('SELECT id, text, created_at AS "createdAt" FROM notes ORDER BY id DESC LIMIT 100')
    return rows
  },
  async add(text) {
    const { rows } = await pool.query('INSERT INTO notes (text) VALUES ($1) RETURNING id', [text])
    return rows[0].id
  },
}
```

## Qoidalar

| Qoida | |
|---|---|
| Faqat parametrli so'rovlar (`?`, `$1`) | Hech qachon `'… WHERE id = ' + id` |
| Ulanish bitta, modul darajasida | Har so'rovda yangi ulanish ochmang |
| `SELECT *` emas | Faqat kerakli ustunlar — parol xeshini tasodifan qaytarmaslik uchun |
| Sxema o'zgarishi | [Migratsiyalar](/docs/server/migrations) |

::: warning Serverless'da SQLite
Vercel kabi platformalarda disk vaqtinchalik — SQLite ma'lumoti yo'qoladi. U yerda PostgreSQL (masalan, Neon) ishlating.
:::
