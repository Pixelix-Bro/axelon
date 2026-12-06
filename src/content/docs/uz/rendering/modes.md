---
title: Render rejimlari
description: SSR, SSG va CSR — har birining ishlash tartibi, qachon tanlash, sahifa va loyiha darajasida sozlash.
---

![](/docs-img/rendering-modes.svg "Uch rejim: HTML qayerda va qachon tayyorlanadi")

Har bir sahifa uchun HTML qayerda tayyorlanishini tanlaysiz.

| Rejim | HTML qachon tayyorlanadi | Qachon tanlash |
|---|---|---|
| `ssr` (default) | Har bir so'rovda, serverda | Shaxsiy, tez o'zgaradigan sahifalar: panel, savat, qidiruv |
| `ssg` | Bir marta, `axelon build` vaqtida | Kam o'zgaradigan: blog, hujjatlar, landing |
| `csr` | Brauzerda (server bo'sh qobiq beradi) | Login ortidagi, SEO kerak bo'lmagan interaktiv ilovalar |

SSR va SSG da foydalanuvchi to'liq HTML'ni darhol ko'radi va qidiruv tizimlari ham. Keyin sahifa brauzerda "jonlanadi" ([hydration](/docs/rendering/hydration)).

## Sahifada tanlash

```axl
<config>
{ "render": "ssg" }
</config>

<template>
  <h1>Biz haqimizda</h1>
</template>
```

## Loyiha bo'yicha

```js title="axelon.config.mjs"
import { defineConfig } from '@axelon/cli/config'

export default defineConfig({
  render: 'ssr',                       // default
  routes: {
    '/blog/**': { render: 'ssg' },     // blog va uning ichidagi hammasi
    '/app/**': { render: 'csr' },
    '/pricing': { render: 'ssg' },     // aynan shu sahifa
  },
})
```

Ustunlik tartibi: sahifadagi `<config>` → `routes` dagi eng uzun mos qoida → umumiy `render`.

## SSG tafsilotlari

- `axelon build` har bir SSG sahifani tayyor HTML faylga aylantiradi — `load()` li va `entries()` li sahifalarni ham. Ular haqiqiy production server orqali render qilinadi, shuning uchun HTML so'rovdagi bilan bir xil.
- `axelon start` bu fayllarni to'g'ridan-to'g'ri beradi: `load()` har so'rovda **qayta ishlamaydi**.
- Dinamik marshrutlar uchun [`entries()`](/docs/routing/dynamic) kerak. U bo'lmasa, build ogohlantiradi va sahifa so'rov bo'yicha render qilinadi.
- Sayt ichidagi havola orqali o'tilganda brauzer ma'lumotni `/__axelon/data` dan oladi — u yerda `load()` ishlaydi (oldindan yuklash bilan).
- Ma'lumot o'zgarganda — qayta build qiling.
- Statik hosting uchun: [eksport](/docs/rendering/static-export).

Bu hujjatlar sayti ham SSG: 120 ta sahifa × 3 til = 360 ta tayyor HTML.

## CSR tafsilotlari

Server faqat qobiq, CSS va skriptni beradi; komponent brauzerda chiziladi. `load()` baribir serverda ishlaydi va natija JSON bo'lib keladi. SEO va birinchi ko'rinish tezligi SSR'dan yomonroq — faqat kerak bo'lganda tanlang.

## Faqat server (JavaScript'siz)

Sahifada interaktivlik bo'lmasa, uni brauzerga **umuman JS yubormasdan** chizish mumkin:

```axl
<config>
{ "client": false }
</config>

<template>
  <article><h1>Maqola</h1><p>Faqat HTML va CSS.</p></article>
</template>
```

Bunday sahifaning ichida faqat kerakli komponentlarni jonlantirish — [Orollar](/docs/rendering/islands).
