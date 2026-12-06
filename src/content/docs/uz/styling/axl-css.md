---
title: Axelon CSS (utility klasslar)
description: Ichki utility-class dvigateli — Tailwind'dagi tanish klass nomlari, @theme tokenlari, dark rejim va o'lchovlar.
---

Axelon'da o'zining utility-class dvigateli bor: `p-4`, `text-xl`, `md:flex`, `hover:bg-red-600` kabi tanish klass nomlari, **bog'liqliksiz**, faqat ishlatilgan klasslar CSS'ga tushadi.

## Yoqish

```css title="src/styles/app.css"
@import "axelon";   /* reset + ishlatilgan tokenlar + utilitylar */

@theme {
  --color-brand: #ff2d20;
  --breakpoint-3xl: 120rem;
  --font-display: "Inter", sans-serif;
}

.card { border-radius: 12px; } /* oddiy CSS ham ishlaydi */
```

`src/styles/app.css` avtomatik topiladi — konfiguratsiya shart emas. Faqat utilitylar kerak bo'lsa (resetsiz): `@import "axelon/utilities";`.

```axl
<template>
  <button class="rounded-xl bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand/80 active:scale-95">
    Boshlash
  </button>
</template>
```

`@theme` dagi `--color-brand` → `bg-brand`, `text-brand/50`, `border-brand` va h.k.

## Nimalar bor

| Guruh | Misollar |
|---|---|
| Layout | `flex`, `grid`, `grid-cols-3`, `gap-4`, `items-center`, `absolute`, `inset-0`, `z-10`, `container` |
| O'lcham va bo'shliq | `p-4`, `mx-auto`, `-mt-2`, `space-y-3`, `w-1/2`, `h-screen`, `max-w-3xl`, `size-10` |
| Matn | `text-sm`, `text-xl/7`, `font-bold`, `tracking-tight`, `truncate`, `line-clamp-3` |
| Fon | `bg-red-500/20`, `bg-linear-to-r from-red-600 to-orange-500` |
| Chegara | `border`, `border-t-2`, `rounded-2xl`, `ring-2`, `divide-y`, `outline` |
| Effektlar | `shadow-lg`, `backdrop-blur-md`, `opacity-50`, `transition`, `duration-300`, `animate-pulse`, `scale-95` |
| Ixtiyoriy qiymat | `w-[calc(100%-2rem)]`, `bg-[#0b0b10]`, `shadow-[0_0_28px_rgba(255,45,32,.35)]` |

## Variantlar (ustma-ust qo'yiladi)

`hover:` `focus-visible:` `active:` `disabled:` `first:` `odd:` `group-hover:` `peer-checked:` `aria-expanded:` `dark:` `motion-reduce:` `print:` `sm:` `md:` `lg:` `xl:` `2xl:` `max-md:` `[&>p]:mt-2` va `!p-0` (important).

```axl
<template>
  <a class="group flex items-center gap-2 rounded-lg p-3 hover:bg-white/5 md:p-4" href="/docs">
    Hujjatlar
    <span class="transition group-hover:translate-x-1">→</span>
  </a>
</template>
```

## Dark rejim

Default — operatsion tizim sozlamasi (`prefers-color-scheme`). Klass bilan boshqarish uchun:

```css
@import "axelon";
@dark class;   /* dark: varianti <html class="dark"> ga qaraydi */
```

## Tekshirilgan

Avtomatik test bir xil belgilashni Tailwind CSS v4 va Axelon CSS bilan Chromium'da chizib, hisoblangan stillarni xususiyatma-xususiyat solishtiradi (59 klass to'plami × 57 xususiyat) — bir xil.

| Starter sahifa (162 klass) | Axelon CSS | Tailwind v4 |
|---|---|---|
| To'liq build | ~1.6 ms | ~12.9 ms |
| Dev'da qayta build | ~0.06 ms | ~0.19 ms |
| CSS hajmi | 4.5 KB | 20.4 KB |

Dizayn tokenlari (ranglar, o'lchamlar) Tailwind CSS v4 mavzusidan olingan (MIT litsenziyasi, © Tailwind Labs).
