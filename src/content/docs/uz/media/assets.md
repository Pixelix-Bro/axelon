---
title: Statik fayllar
description: public/ papkasi — favicon, shriftlar, rasmlar, robots.txt; kesh sarlavhalari, Range, xavfsizlik va fayl nomlari.
---

`public/` papkasidagi fayllar saytning ildizidan o'zgarishsiz beriladi:

| Fayl | URL |
|---|---|
| `public/favicon.png` | `/favicon.png` |
| `public/fonts/inter.woff2` | `/fonts/inter.woff2` |
| `public/brand/og.png` | `/brand/og.png` |
| `public/robots.txt` | `/robots.txt` (avtomatik versiya o'rniga) |

```axl
<template>
  <img src="/brand/logo.svg" alt="Axelon" width="120" height="32" />
  <a href="/docs/price-list.pdf" download>Narxlar (PDF)</a>
</template>
```

## Kesh

| Fayl | `Cache-Control` |
|---|---|
| `public/` fayllari | `public, max-age=3600` + `ETag` (o'zgarmagan bo'lsa 304) |
| Build qilingan JS/CSS (`/__axelon/client/assets/…`, nomida hash) | `public, max-age=31536000, immutable` |

`public/` fayllari nomida hash yo'q, shuning uchun bir soat keshlanadi. Tez-tez o'zgaradigan faylni yangilaganda nomini ham o'zgartiring (`logo-v2.svg`) yoki CDN keshini tozalang.

## Imkoniyatlar

- **Range** so'rovlari (206/416) — video va katta fayllar bo'laklab yuklanadi.
- To'g'ri MIME turlari (shu jumladan `.mp4`, `.webm`, `.vtt`, `.woff2`, `.avif`).
- brotli/gzip siqish matnli fayllar uchun.

## Xavfsizlik

- Nuqta bilan boshlanadigan fayllar (`.env`, `.git`) **hech qachon** berilmaydi.
- `../` bilan papkadan chiqib bo'lmaydi; symlink orqali ham (realpath tekshiriladi).
- `public/` ga maxfiy narsa qo'ymang — u yerdagi hamma narsa ochiq.

## Komponentdan import

`.axl` va JS kodda rasm yoki shriftni `import logo from './logo.png'` qilib bo'lmaydi — fayllarni `public/` ga qo'ying va `/…` yo'li bilan murojaat qiling. Rasmlar uchun [`<Image>`](/docs/media/image) ishlating — u `public/` dagi rasmni avtomatik optimallashtiradi.

## Shriftlar

```css title="src/styles/app.css"
@font-face {
  font-family: "Inter";
  src: url("/fonts/inter-var.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}
```

Birinchi ekrandagi shriftni oldindan yuklash: `useHead({ link: [{ rel: 'preload', href: '/fonts/inter-var.woff2', as: 'font', type: 'font/woff2', crossorigin: 'anonymous' }] })`.
