---
title: "<config> bo'limi"
description: Komponent va sahifa uchun statik sozlamalar — render rejimi, SEO, hydration, islands va atributlar.
---

`<config>` — komponent fayli oxiridagi **statik JSON**. U kompilyatsiya vaqtida o'qiladi, shuning uchun ichida o'zgaruvchi, funksiya yoki izoh bo'lmaydi.

```axl
<template><h1>Narxlar</h1></template>

<config>
{
  "title": "Narxlar",
  "description": "Axelon uchun tariflar va narxlar.",
  "render": "ssg",
  "image": "/og/pricing.png"
}
</config>
```

## Barcha kalitlar

| Kalit | Qiymat | Ma'nosi |
|---|---|---|
| `render` | `"ssr"` · `"ssg"` · `"csr"` | Sahifa qanday tayyorlanadi ([Rendering rejimlari](/docs/rendering/modes)) |
| `title` | matn | `<title>` va Open Graph sarlavhasi |
| `description` | matn | Meta description |
| `image` | URL | Ulashish rasmi (Open Graph / Twitter) |
| `robots` | matn | Masalan `"noindex, nofollow"` |
| `noindex` | `true` / `false` | Qidiruv tizimlari indekslamasin |
| `sitemap` | `true` / `false` | `/sitemap.xml` ga qo'shilsinmi |
| `hydrate` | `true` / `false` | `false` — sahifa HTML bo'lib qoladi, brauzerda jonlanmaydi |
| `client` | `true` / `false` | Islands: `false` — sahifa JS'siz; `true` — shu komponent alohida "orol" bo'lib jonlanadi |
| `inheritAttrs` | `true` / `false` | `false` — ortiqcha atributlar root elementga o'tmaydi |
| `name` | matn | Devtools va xato xabarlaridagi komponent nomi |
| `cache` | — | Kelajak uchun band qilingan |

Noma'lum kalit — kompilyatsiya xatosi **`AXL5002`**. JSON xato bo'lsa (vergul, qo'shtirnoq) — qator va ustun bilan xato chiqadi.

## Qachon `<config>`, qachon `useHead()`

| Kerak bo'lgani | Tavsiya |
|---|---|
| Doimiy sarlavha va tavsif | `<config>` |
| Ma'lumotga bog'liq sarlavha (maqola nomi) | `load()` dan `title` qaytarish |
| Holatga bog'liq sarlavha (`(3) Xabarlar`) | `useHead(() => ({ … }))` |
| JSON-LD, qo'shimcha meta teglar | `useHead({ jsonLd: … })` |

Batafsil: [SEO](/docs/rendering/seo), [`<head>` boshqaruvi](/docs/rendering/head).

## Misol: JS'siz sahifa va bitta orol

```axl title="src/routes/blog/[slug]/page.axl"
<script>
import LikeButton from '../../../components/LikeButton.axl'
const props = defineProps({ data: undefined })
</script>

<template>
  <article>
    <h1>{{ props.data.title }}</h1>
    <LikeButton :id="props.data.id" />
  </article>
</template>

<config>
{ "client": false }
</config>
```

```axl title="src/components/LikeButton.axl"
<script>
import { state } from '@axelon/core'
const props = defineProps({ id: undefined })
const likes = state(0)
function like() { likes.value += 1 }
</script>

<template>
  <button on:click="like">♥ {{ likes.value }}</button>
</template>

<config>
{ "client": true }
</config>
```

Sahifa JavaScript'siz yuboriladi, faqat `LikeButton` o'z kodi bilan jonlanadi. Batafsil: [Islands](/docs/rendering/islands).
