---
title: Muhit o'zgaruvchilari
description: .env fayllari, yuklanish tartibi, AXELON_SECRET, maxfiy qiymatlarni brauzerdan himoyalash va production.
---

Maxfiy kalitlar, baza manzili va sozlamalar kodda emas, **muhit o'zgaruvchilarida** saqlanadi.

```bash title=".env"
# Bu faylni hech qachon git'ga qo'shmang
DATABASE_URL=postgres://localhost:5432/app
STRIPE_KEY="sk_test_123"
AXELON_SECRET=uzunligi-kamida-32-belgi-bo'lgan-tasodifiy-qator
```

Server kodida o'qish:

```js title="src/server/db.js"
const url = process.env.DATABASE_URL
if (!url) throw new Error('DATABASE_URL o‘rnatilmagan')
export const config = { url }
```

## Yuklanish tartibi

`axelon dev` va `axelon start` quyidagi fayllarni shu tartibda o'qiydi. **Birinchi topilgan qiymat yutadi**, allaqachon mavjud muhit o'zgaruvchilari hech qachon almashtirilmaydi:

| # | Fayl | Qachon |
|---|---|---|
| 1 | `.env.development.local` / `.env.production.local` | Shu rejimda, faqat sizning kompyuteringizda |
| 2 | `.env.local` | Har doim, faqat sizning kompyuteringizda |
| 3 | `.env.development` / `.env.production` | Shu rejimda |
| 4 | `.env` | Har doim |

Rejim `NODE_ENV` ga qarab: `production` yoki `development`.

## Sintaksis

| Qator | Natija |
|---|---|
| `KEY=value` | `value` |
| `KEY="a b # c"` | `a b # c` (qo'shtirnoq ichida `#` izoh emas) |
| `KEY=value # izoh` | `value` |
| `export KEY=value` | `value` |
| `# ...` | Izoh |

## Brauzerga tushmaydi

`process.env` faqat **server kodida** ishlatiladi: `load()`, `src/api/`, `src/server/`. Bu fayllar brauzer bundle'iga kirmaydi. Komponent `<script>` ida `process.env.STRIPE_KEY` yozmang — u brauzerda ishlaydi.

Brauzerga ochiq qiymat kerak bo'lsa (masalan, analitika ID), uni `load()` dan qaytaring:

```js
export function load() {
  return { analyticsId: process.env.ANALYTICS_ID ?? null }
}
```

## AXELON_SECRET

Sessiya va imzolangan cookie'lar uchun kamida 32 belgili maxfiy kalit.

- **Development**: yo'q bo'lsa, `axelon dev` o'zi yaratib `.env` ga yozadi.
- **Production**: server kodi undan foydalansa-yu, o'rnatilmagan bo'lsa — server **ishga tushmaydi** (birinchi so'rovda emas, darhol xato).

Yangi kalit yaratish:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
```

## Production

Hosting panelida (Vercel, Docker, systemd) o'zgaruvchilarni o'rnating — `.env` faylni serverga yuklash shart emas. `.gitignore` da `.env*` (lekin `.env.example` emas) bo'lsin va jamoa uchun `.env.example` da faqat nomlarni qoldiring.
