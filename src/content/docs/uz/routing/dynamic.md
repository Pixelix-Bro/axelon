---
title: Dinamik marshrutlar
description: [param], [[ixtiyoriy]] va [...hammasi] segmentlari, params obyekti va entries() bilan oldindan generatsiya.
---

URL'ning bir qismi o'zgaruvchan bo'lsa — papka nomini kvadrat qavsga oling.

| Papka | Mos keladi | `params` |
|---|---|---|
| `users/[id]` | `/users/42` | `{ id: '42' }` |
| `[[lang]]` | `/` va `/en` | `{ lang: '' }` yoki `{ lang: 'en' }` |
| `docs/[...path]` | `/docs/a/b` | `{ path: 'a/b' }` |
| `shop/[cat]/[item]` | `/shop/books/42` | `{ cat: 'books', item: '42' }` |

Qiymatlar doim **matn**. Raqam kerak bo'lsa o'zgartiring va tekshiring.

## Misol: foydalanuvchi sahifasi

```axl title="src/routes/users/[id]/page.axl"
<script>
import { HttpError } from '@axelon/server'

export async function load({ params }) {
  const id = Number(params.id)
  if (!Number.isInteger(id) || id < 1) throw new HttpError(404, 'Topilmadi')
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
  if (!res.ok) throw new HttpError(404, 'Topilmadi')
  const user = await res.json()
  return { title: user.name, user }
}

const props = defineProps({ data: undefined })
</script>

<template>
  <h1>{{ props.data.user.name }}</h1>
  <p>{{ props.data.user.email }}</p>
</template>
```

`load()` qaytargan `title` avtomatik sahifa sarlavhasiga aylanadi: `Leanne Graham · Sayt nomi`.

## Ixtiyoriy segment `[[…]]`

Bir sahifa ikki shaklda ochilishi kerak bo'lsa: `/` va `/en`. Asosiy qo'llanilishi — [til prefiksi](/docs/routing/i18n). Bo'sh bo'lsa `params.lang === ''`.

## Hammasini ushlovchi `[...…]`

Qolgan butun yo'lni bitta parametrga oladi — hujjatlar, fayl brauzeri, CMS sahifalari uchun:

```js
// src/routes/docs/[...path]/page.axl ichida
export async function load({ params }) {
  const parts = params.path.split('/') // 'routing/dynamic' → ['routing', 'dynamic']
  return { parts }
}
```

## SSG: entries()

[Statik generatsiya](/docs/rendering/modes) (`render: 'ssg'`) qilinadigan dinamik sahifa qaysi URL'lar uchun yaratilishini bilishi kerak:

```axl
<script>
export function entries() {
  return [{ slug: 'salom-dunyo' }, { slug: 'axelon-bilan-tanishuv' }]
}

export async function load({ params }) {
  return { title: params.slug }
}

const props = defineProps({ data: undefined })
</script>

<config>
{ "render": "ssg" }
</config>

<template>
  <h1>{{ props.data.title }}</h1>
</template>
```

`entries()` asinxron ham bo'lishi mumkin (bazadan o'qish). Loyiha [i18n](/docs/routing/i18n) bilan ishlasa, `lang` ni yozmang — framework har bir til uchun ko'paytiradi.

## Xavfsizlik

`params` — foydalanuvchi kiritgan ma'lumot. Fayl yo'li yoki SQL'ga to'g'ridan-to'g'ri qo'ymang: ro'yxat bilan solishtiring yoki [validatsiya](/docs/data/validation) qiling.
