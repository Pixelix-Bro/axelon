---
title: Vercel
description: Axelon'ni Vercel'ga joylash — Build Output API, avtomatik aniqlash, muhit o'zgaruvchilari va cheklovlar.
---

Axelon Vercel'da Build Output API v3 orqali ishlaydi: statik fayllar va SSG sahifalar CDN'dan, SSR sahifalar va API — bitta yengil funksiyadan.

## Qadamlar

1. Loyihani GitHub'ga yuklang (`create-axelon` `vercel.json` ni allaqachon yaratgan).
2. Vercel'da **Add New → Project** → repo'ni tanlang. Framework Preset: **Other** (sozlamalar `vercel.json` dan olinadi).
3. **Environment Variables**: `AXELON_SECRET` (32+ belgi), kerak bo'lsa `DATABASE_URL`, `SITE_URL`.
4. Deploy.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": null,
  "installCommand": "npm install",
  "buildCommand": "npm run build"
}
```

Vercel'da build qilinganda (`VERCEL=1`) `axelon build` avtomatik `.vercel/output` ni yaratadi. Lokal tekshirish: `npx axelon build --vercel`.

## Nima qayerda ishlaydi

| | Vercel'da |
|---|---|
| SSG sahifalar, `public/`, JS/CSS | CDN |
| SSR sahifalar, `load()`, `src/api` | Bitta Node funksiya (kompilyator va TypeScript'siz) |
| Deployment va preview domenlari | Host tekshiruvida avtomatik ruxsat |
| `<Image>` optimizatsiyasi | Funksiyada (`sharp` bilan) |

## Ishlamaydi

| Imkoniyat | Sabab | Muqobil |
|---|---|---|
| WebSocket (`src/server/websocket.js`) | Funksiyalarda doimiy ulanish yo'q | Tashqi real-time xizmat yoki VPS |
| Fon vazifalari (`jobs.js`) | Jarayon doimiy emas | Platforma rejalashtiruvchisidan `src/api/…` ni chaqirish |
| SQLite | Disk vaqtinchalik (`/tmp`) | PostgreSQL (Marketplace'dagi Neon va h.k.) |
| Video qayta ishlash | FFmpeg yo'q | Pleyer ishlaydi; qayta ishlash — alohida serverda |
| Xotira keshi / sessiyalar | Nusxalar o'rtasida umumiy emas | Redis |

## Holat

Build natijasi yaratilib, funksiya alohida papkada haqiqatan ishga tushirib sinalgan. Vercel'ga haqiqiy deploy avtomatik testlarda yo'q — birinchi deploydan keyin asosiy sahifa va `/api/health` ni tekshiring.
