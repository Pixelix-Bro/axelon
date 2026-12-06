---
title: Statik eksport
description: axelon export — butun saytni serversiz statik fayllarga aylantirish, cheklovlar va hosting.
---

`axelon export` saytni oddiy fayllarga aylantiradi: istalgan statik hostingga (GitHub Pages, Netlify, S3, Nginx) yoki mobil ilovaga joylash mumkin.

```bash
npm run build
npx axelon export dist
```

Natija:

```text
dist/
├─ index.html
├─ about/index.html
├─ blog/salom-dunyo/index.html
├─ __axelon/client/…        ← JS va CSS
├─ __axelon/data/…json      ← sahifalar orasida o'tish uchun ma'lumot
├─ sitemap.xml
└─ robots.txt
```

Sahifalar haqiqiy server tomonidan chiziladi — HTML `axelon start` bergani bilan **bir xil**. Sahifalar orasidagi o'tish va [oldindan yuklash](/docs/routing/prefetch) ham ishlaydi: ma'lumot JSON fayllardan olinadi.

## Nima eksport bo'lmaydi

| Imkoniyat | Sabab | Muqobil |
|---|---|---|
| API marshrutlari (`src/api`) | Server kerak | Alohida serverga joylang yoki tashqi API |
| POST qiladigan formalar | Server kerak | Tashqi forma xizmati yoki API |
| `entries()` siz dinamik sahifalar | Qaysi URL'lar borligi noma'lum | `entries()` qo'shing |
| Rasm o'lchamini o'zgartirish | `sharp` server kerak | Tayyor o'lchamdagi rasmlar, `unoptimized` |
| `ctx.cookie()` ga bog'liq `load()` | So'rov yo'q | Brauzerda `resource()` |

Eksport o'tkazib yuborilgan sahifalar va ogohlantirishlarni ro'yxat qilib chiqaradi.

## Hosting

| Hosting | Sozlash |
|---|---|
| Nginx | `try_files $uri $uri/index.html =404;` |
| GitHub Pages | `dist` ni `gh-pages` ga yuklang |
| Netlify / Cloudflare Pages | Build: `npm run build && npx axelon export dist`, papka: `dist` |

404 sahifa (`_404.axl` yoki ichki) har doim `404.html` sifatida yoziladi — ko'p hostinglar uni avtomatik ishlatadi.

Batafsil: [Statik hosting](/docs/deploy/static).
