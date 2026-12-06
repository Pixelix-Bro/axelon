---
title: Rasmlar <Image>
description: Ichki <Image> komponenti — AVIF/WebP, moslashuvchan srcset, CLS'siz joy, lazy yuklash, priority va fill rejimi.
---

`<Image>` — import qilinmaydigan ichki komponent. U oddiy `<img>` ning barcha yaxshi amaliyotlarini o'zi bajaradi.

```axl
<template>
  <Image src="/photos/workshop.jpg" alt="Kulolchilik ustaxonasi" width="1600" height="1067" />
</template>
```

Natija (soddalashtirilgan):

```html
<img src="/__axelon/image?url=%2Fphotos%2Fworkshop.jpg&w=1920&q=75"
     srcset="…w=828 1x, …w=1920 2x" width="1600" height="1067"
     alt="Kulolchilik ustaxonasi" loading="lazy" decoding="async">
```

## Nima avtomatik

| | |
|---|---|
| Format | Brauzer qabul qilsa AVIF, keyin WebP, aks holda asl format |
| O'lcham | `public/` dagi rasm kerakli kenglikka kichraytiriladi (`sharp` bilan) va abadiy keshlanadi |
| Layout shift yo'q | `width`/`height` joyni oldindan band qiladi (CLS 0) |
| Lazy | Ekranga yaqinlashganda yuklanadi, dekodlash asinxron |
| CDN rasmlari | `images.unsplash.com` va `*.imgix.net` — o'lcham URL orqali, server ishlamaydi |

`sharp` o'rnatilmagan bo'lsa (`npm i sharp`), rasmlar o'zgartirilmasdan beriladi — sayt ishlaydi, faqat optimizatsiya yo'q.

## Moslashuvchan rasm: sizes

Rasm ekran kengligiga qarab o'zgarsa, `sizes` bering — brauzer to'g'ri faylni tanlaydi:

```axl
<template>
  <Image src="/blog/cover.jpg" alt="" width="2400" height="1260" sizes="(max-width: 768px) 100vw, 720px" />
</template>
```

## Asosiy rasm: priority

Birinchi ekranda ko'rinadigan eng katta rasm (LCP) uchun:

```axl
<template>
  <Image src="/hero.jpg" alt="Yangi kolleksiya" width="1920" height="1080" priority />
</template>
```

`priority` — `<head>` ga `preload` (`fetchpriority="high"`), lazy o'chadi. Sahifada bitta-ikkitadan ortiq bermang.

## Ota blokni to'ldirish: fill

```axl
<template>
  <div class="cover">
    <Image src="/products/vase.jpg" alt="Ko'k vaza" fill fit="cover" sizes="(max-width: 640px) 100vw, 33vw" />
  </div>
</template>

<style scoped>
.cover { position: relative; aspect-ratio: 4 / 3; border-radius: 16px; overflow: hidden; }
</style>
```

`fill` da ota element `position: relative` bo'lishi va o'lchami bo'lishi kerak.

## Props

| Prop | Default | |
|---|---|---|
| `src` | — | `/…` (public/), Unsplash/imgix URL yoki boshqa URL (o'zgarishsiz) |
| `alt` | — | **Majburiy**. Bezak rasm — `alt=""` |
| `width`, `height` | — | Asl o'lcham, px |
| `sizes` | — | Media shartlari |
| `priority` | `false` | LCP rasmi |
| `quality` | `75` | 1–100 |
| `fill` / `fit` | `false` / `cover` | Ota blokni to'ldirish |
| `unoptimized` | `false` | Faylni o'zgartirmasdan berish (SVG, GIF uchun shart emas — ular o'zi o'zgartirilmaydi) |

## Statik eksportda

`axelon export` kerakli o'lchamlarni oldindan yaratadi — server bo'lmasa ham optimallashtirilgan rasmlar beriladi.

Faqat `public/` dagi rasmlar va ruxsat etilgan CDN'lar optimallashtiriladi; ixtiyoriy tashqi URL o'zgarishsiz qo'yiladi — bu serveringizni begona rasmlar uchun proksi bo'lishdan saqlaydi.
