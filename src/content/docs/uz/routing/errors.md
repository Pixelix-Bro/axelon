---
title: Xato va 404 sahifalari
description: Maxsus 404 sahifa, load() dan HttpError tashlash, holat kodlari va komponent xatolarini ushlash.
---

## 404 sahifa

`src/routes/_404.axl` (yoki `not-found.axl`) yarating — u hech bir marshrutga mos kelmagan URL'larda **404 holat kodi** bilan chiqadi va ildiz layout ichida chiziladi:

```axl title="src/routes/_404.axl"
<template>
  <section class="nf">
    <h1>404</h1>
    <p>Bunday sahifa yo'q.</p>
    <a href="/">Bosh sahifaga qaytish</a>
  </section>
</template>

<style scoped>
.nf { text-align: center; padding: 6rem 1rem; }
h1 { font-size: 6rem; margin: 0; color: #ff2d20; }
</style>
```

Fayl bo'lmasa, Axelon o'zining oddiy 404 sahifasini ko'rsatadi.

## load() dan xato

Marshrut mos kelsa-yu, ma'lumot topilmasa (`/blog/yoq-maqola`) — `HttpError` tashlang:

```js
import { HttpError } from '@axelon/server'

export async function load({ params }) {
  const post = await findPost(params.slug)
  if (post === null) throw new HttpError(404, 'Maqola topilmadi')
  if (post.private) throw new HttpError(403, 'Ruxsat yo‘q')
  return { title: post.title, post }
}

async function findPost(slug) { return null }
```

| Xato | Javob |
|---|---|
| `HttpError(404)` | Sizning `_404.axl` sahifangiz, holat 404 |
| Boshqa 4xx (`400`, `401`, `403`, `410`…) | Oddiy sahifa: kod va xabar, shu holat kodi bilan |
| Boshqa har qanday xato | 500. Production'da tafsilot ko'rsatilmaydi, dev'da — xato oynasi |

4xx xabarlari foydalanuvchiga ko'rinadi — ichki tafsilot yozmang.

## Development xato oynasi

`axelon dev` da server yoki brauzer xatosi bo'lsa, sahifa ustida fayl, qator va kod bo'lagi bilan xato oynasi chiqadi. Faylni saqlashingiz bilan oyna yo'qoladi.

## Komponent xatolari: onError

Sahifaning bir qismi xato bersa, butun sahifa yiqilmasligi uchun:

```axl title="src/components/SafeBox.axl"
<script>
import { state, onError } from '@axelon/core'
const failed = state(false)
onError(error => {
  console.error(error)
  failed.value = true
  return true // xato shu yerda ushlandi
})
</script>

<template>
  <if condition="failed.value">
    <p role="alert">Bu bo'limni ko'rsatib bo'lmadi.</p>
    <else><slot /></else>
  </if>
</template>
```

`<SafeBox><Chart /></SafeBox>` — `Chart` ichidagi xato faqat shu blokni almashtiradi. Batafsil: [Hayot sikli](/docs/components/lifecycle).
