---
title: Fon vazifalari
description: src/server/jobs.js — davriy vazifalar, intervallar, timeout, bekor qilish va bir vaqtda ikki marta ishlamaslik.
---

Har 5 daqiqada eski sessiyalarni tozalash, har kuni hisobot yuborish — `src/server/jobs.js`:

```js title="src/server/jobs.js"
export default [
  {
    name: 'cleanup',
    every: '5m',
    run: async ({ signal }) => {
      const res = await fetch('https://example.com/cleanup', { method: 'POST', signal })
      console.log('[job] cleanup', res.status)
    },
  },
  {
    name: 'heartbeat',
    every: '1m',
    immediate: true,
    run: () => console.log(`[job] heartbeat ${new Date().toISOString()}`),
  },
]
```

## Maydonlar

| Maydon | Ma'nosi |
|---|---|
| `name` | Log va statistika uchun |
| `every` | Millisekund yoki `'30s'`, `'5m'`, `'1h'`, `'1d'` (kamida 100 ms) |
| `run({ signal, name })` | Vazifa; `async` bo'lishi mumkin |
| `immediate` | Server ishga tushishi bilan bir marta (default `false`) |
| `timeout` | Shundan keyin `signal` bekor qilinadi (default — interval) |

## Kafolatlar

- **Ustma-ust ishlamaydi**: oldingi ishga tushirish tugamagan bo'lsa, navbatdagisi o'tkazib yuboriladi.
- Xato butun serverni yiqitmaydi: `[axelon] job "cleanup" failed: …` deb log qilinadi va keyingi safar qayta urinadi.
- Server to'xtaganda ishlayotgan vazifalarga `signal` orqali xabar beriladi va ular tugashi kutiladi.

## Cheklovlar

| Holat | Yechim |
|---|---|
| Vercel / serverless | Vazifalar ishlamaydi — Vercel Schedules kabi platforma rejalashtiruvchisidan `src/api/` marshrutini chaqiring |
| Bir nechta server nusxasi | Har birida ishlaydi — faqat bittasida kerak bo'lsa, baza qulfi yoki alohida worker |
| Aniq vaqt ("har kuni 09:00") | `every` faqat interval. Cron kerak bo'lsa — tizim cron yoki platforma rejalashtiruvchisi |
