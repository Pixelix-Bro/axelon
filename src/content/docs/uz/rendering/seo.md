---
title: SEO
description: Har bir sahifa avtomatik oladigan meta teglar, sitemap, robots, kanonik URL, Open Graph va build vaqtidagi SEO tekshiruvi.
---

Axelon to'liq HTML'ni serverda chizadi — qidiruv tizimlari va ijtimoiy tarmoqlar sahifani JavaScript'siz to'liq ko'radi. Qo'shimcha kutubxona kerak emas.

## Avtomatik

| Nima | Manba |
|---|---|
| `<html lang>` | Config `lang` yoki [i18n](/docs/routing/i18n) tili |
| `<title>` — `Sahifa · Sayt` | `load()` → `title`, `<config>` → `title`, `useHead` |
| `<meta name="description">` | Sahifa → `description`, bo'lmasa config'dagi |
| `<link rel="canonical">` | `siteUrl` + yo'l (so'rov parametrlarisiz) |
| Open Graph va Twitter card | Yuqoridagi ma'lumotlardan; rasm bo'lsa `summary_large_image` |
| `robots` | `noindex: true` → `noindex, nofollow` (404 sahifada avtomatik) |
| `hreflang` | Ko'p tilli saytlarda barcha tillar + `x-default` |
| `/sitemap.xml` | Barcha statik sahifalar + `entries()` dagi dinamiklar |
| `/robots.txt` | Indekslashga ruxsat va sitemap manzili |
| Oxiridagi `/` | `/about/` → 301 `/about` |
| Holat kodlari | Haqiqiy 404, 403… |

## Sozlash

```js title="axelon.config.mjs"
import { defineConfig } from '@axelon/cli/config'

export default defineConfig({
  title: "Kulolchilik do'koni",
  description: "Qo'lda yasalgan sopol idishlar — butun O'zbekiston bo'ylab yetkazib berish.",
  siteUrl: 'https://kulol.uz',
  image: '/og.png',
  locale: 'uz_UZ',
  twitter: '@kulol',
})
```

`siteUrl` productionda **majburiy** — usiz kanonik va Open Graph URL'lari to'liq bo'lmaydi.

## Sahifa darajasida

```axl
<config>
{ "title": "Narxlar", "description": "Uchta tarif: bepul, Pro va Biznes. Istalgan vaqtda bekor qilish mumkin.", "image": "/og/pricing.png" }
</config>

<template>
  <h1>Narxlar</h1>
</template>
```

Ma'lumotga bog'liq bo'lsa — `load()` dan `title` va `description` qaytaring yoki [`useHead`](/docs/rendering/head).

## Sitemap'dan chiqarish

```axl
<config>
{ "noindex": true, "sitemap": false }
</config>

<template>
  <h1>Ichki sahifa</h1>
</template>
```

`public/robots.txt` yoki `public/sitemap.xml` qo'ysangiz — avtomatik versiya o'rniga o'shalar beriladi.

## Build tekshiruvi

`axelon build` parametrsiz har bir sahifani chizib, muammolarni ko'rsatadi:

- `title` yo'q yoki juda uzun;
- `description` 50–160 belgidan tashqari;
- `lang`, viewport, canonical yoki Open Graph yo'q;
- `<h1>` aynan bitta emas;
- `alt` yoki o'lchamsiz rasmlar.

Kompilyator ham `alt` siz `<img>` uchun `AXL6001` ogohlantiradi.

## Tezlik ham SEO

Core Web Vitals reytingga ta'sir qiladi. Axelon: server render, brotli/gzip, `modulepreload`, import "sharsharasi" yo'q, `103 Early Hints`, `Server-Timing`. Rasmlar uchun [`<Image>`](/docs/media/image) — o'lchamlar va `priority` bilan.
