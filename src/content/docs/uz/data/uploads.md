---
title: Fayl yuklash
description: Brauzerdan serverga fayl yuklash — oqim bilan saqlash, o'lcham va tur cheklovi, progress va xavfsizlik.
---

Axelon serveri faylni xotiraga to'liq o'qimasdan, **oqim** bilan diskka yozishga imkon beradi. Eng sodda va xavfsiz usul — faylni so'rov tanasining o'zi sifatida (`PUT`) yuborish.

## Server

```js title="src/api/upload.js"
import { createWriteStream } from 'node:fs'
import { mkdir, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { Transform } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import { randomUUID } from 'node:crypto'
import { HttpError } from '@axelon/server'

const MAX = 5 * 1024 * 1024 // 5 MB
const TYPES = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' }

export async function PUT(ctx) {
  const ext = TYPES[ctx.req.headers['content-type']]
  if (ext === undefined) throw new HttpError(415, 'Faqat PNG, JPEG yoki WebP')
  const declared = Number(ctx.req.headers['content-length'])
  if (declared > MAX) throw new HttpError(413, 'Fayl 5 MB dan katta')

  await mkdir('uploads', { recursive: true })
  const file = join('uploads', `${randomUUID()}.${ext}`) // nomni o'zimiz beramiz
  let size = 0
  const limit = new Transform({
    transform(chunk, _enc, done) {
      size += chunk.length
      done(size > MAX ? new HttpError(413, 'Fayl 5 MB dan katta') : null, chunk)
    },
  })
  try {
    await pipeline(ctx.req, limit, createWriteStream(file), { signal: ctx.signal })
  } catch (error) {
    await rm(file, { force: true }) // chala faylni o'chiramiz
    throw error
  }
  return { file, size }
}
```

Bu kod sinovdan o'tgan: PNG → `200`, HTML → `415`, 6 MB → `413`, chala fayllar o'chiriladi.

## Brauzer

```axl
<script>
import { state } from '@axelon/core'
const status = state('')
async function pick(event) {
  const file = event.currentTarget.files?.[0]
  if (!file) return
  if (file.size > 5 * 1024 * 1024) { status.value = 'Fayl juda katta'; return }
  status.value = 'Yuklanmoqda…'
  const res = await fetch('/api/upload', { method: 'PUT', headers: { 'content-type': file.type }, body: file })
  const body = await res.json()
  status.value = res.ok ? `Saqlandi: ${body.size} bayt` : body.error.message
}
</script>

<template>
  <input type="file" accept="image/png,image/jpeg,image/webp" on:change="pick" />
  <p role="status">{{ status.value }}</p>
</template>
```

## Progress ko'rsatish

`fetch` yuklash progressini bermaydi. [PULSE](/docs/data/pulse) kerak bo'lganda avtomatik XHR'ga o'tadi:

```js
import { pulse } from '@axelon/pulse'
const file = new Blob(['salom'], { type: 'image/png' }) // aslida <input type="file"> dan
await pulse.put('/api/upload', file, {
  headers: { 'content-type': file.type },
  onUploadProgress: p => { if (p.ratio !== null) console.log(Math.round(p.ratio * 100) + '%') },
})
```

## Xavfsizlik ro'yxati

| Qoida | Nima uchun |
|---|---|
| Fayl nomini o'zingiz yarating (`randomUUID`) | `../../etc/passwd` kabi nomlar |
| Tur ro'yxati (allowlist) | `.html`, `.svg` orqali XSS |
| O'lcham — sarlavhada **va** oqimda | `Content-Length` yolg'on bo'lishi mumkin |
| Yuklangan fayllarni `public/` ga emas, alohida joyga | Fayl kod sifatida ochilmasin |
| Rasm bo'lsa — qayta kodlang (masalan `sharp`) | Yashirin ma'lumot va metadata |
| Kim yuklay oladi — [autentifikatsiya](/docs/server/auth) | Diskni to'ldirish hujumi |

::: note Serverless platformalarda
Vercel kabi joylarda disk vaqtinchalik va so'rov tanasi cheklangan. U yerda fayllarni obyekt saqlash xizmatiga (S3 va h.k.) to'g'ridan-to'g'ri yuklang.
:::

Katta videolar uchun bo'laklab yuklash tayyor: [Video Engine](/docs/media/video-engine).
