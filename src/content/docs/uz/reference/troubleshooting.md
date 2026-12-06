---
title: Muammolarni hal qilish
description: Eng ko'p uchraydigan xatolar va ularning yechimi — o'rnatish, build, hydration, CSRF, sessiya, deploy.
---

Avval: `npx axelon doctor` — Node versiyasi, paketlar, config va muhitni tekshiradi.

## O'rnatish va ishga tushirish

| Belgi | Sabab | Yechim |
|---|---|---|
| `Cannot find module …/node_modules/@axelon/core/dist/index.js` (monorepo) | Paketlar build qilinmagan | Repo ildizida `npm install && npm run build` (sayt skriptlari buni o'zi qiladi) |
| `Unsupported engine` / `node:sqlite` topilmadi | Node eski | Node 22+ (SQLite uchun 22.13+) |
| `Port 3000 is in use` | Port band | `--port 3001` yoki bo'shini avtomatik tanlashga qo'ying |
| Productionda server ishga tushmaydi: `AXELON_SECRET` | Maxfiy kalit yo'q | `npx axelon secret` → hosting muhitiga qo'shing |

## Kompilyatsiya

| Kod | Odatiy sabab |
|---|---|
| `AXL2102` | Template'da e'lon qilinmagan nom — `<script>` da yozing yoki import qiling |
| `AXL2103` | `on:click="count.value++"` — funksiya nomi yoki chaqiruv yozing |
| `AXL2104` | Komponent import qilinmagan |
| `AXL3101` | `<for>` da `key` yo'q |
| `AXL1105` | Template ichida `<script>` / `<style>` |

To'liq ro'yxat: [Xato kodlari](/docs/reference/errors).

## Brauzerda

| Belgi | Yechim |
|---|---|
| `AXR0901 Hydration mismatch` | Server va brauzer turli HTML chizgan: sana, `Math.random`, `window` — [Hydration](/docs/rendering/hydration) |
| Tugma bosilmaydi, JS yo'qdek | Sahifa `client: false`? Komponentga `client: true` bering ([Orollar](/docs/rendering/islands)) |
| `state` o'zgardi, ekran yo'q | Massiv/obyekt ichi o'zgartirilgan — yangi nusxa bering ([state](/docs/reactivity/state)) |
| Prop yangilanmaydi | Props destrukturlangan (`AXL2204`) — `props.x` o'qing |
| Tashqi API'ga `fetch` bloklandi | CSP `connect-src 'self'` — o'z `src/api` orqali ([CSP](/docs/server/csp)) |

## Server

| Belgi | Yechim |
|---|---|
| POST → `403 CSRF` | So'rov boshqa origin'dan; brauzerdagi `fetch` muammosiz. Test/curl'da `Origin` sarlavhasini bering |
| `403` Host | `siteUrl` / `allowedHosts` ga domenni qo'shing |
| `429` | Rate limit — `security.rateLimit` ni moslang |
| Login'dan keyin sessiya yo'q | `sessions()` middleware birinchi bo'lsin; HTTP'da `Secure` cookie — `localhost` dan boshqa joyda HTTPS kerak |
| Proksi ortida IP har doim bir xil | `trustProxy: true` |
| `ERR_HTTP_HEADERS_SENT` | Javob ikki marta yuborilgan: `ctx.redirect()` dan keyin `return` qiling |

## Deploy

| Belgi | Yechim |
|---|---|
| Vercel'da SQLite ma'lumoti yo'qoladi | PostgreSQL ishlating |
| Vercel'da WebSocket/jobs ishlamaydi | Uzoq ishlaydigan server kerak ([Vercel](/docs/deploy/vercel)) |
| Docker'da `EACCES … data` | Eski Dockerfile — `COPY --chown=node:node` ([Docker](/docs/deploy/docker)) |
| Statik saytda `/about` 404 | Hosting `about/index.html` ni topmayapti — `try_files $uri $uri/index.html` |

Yechim topilmasa: xato matni, `axelon doctor --json` natijasi va `x-request-id` bilan issue oching.
