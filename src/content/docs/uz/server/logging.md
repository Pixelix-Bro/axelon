---
title: Loglar va kuzatish
description: Konsol qayerga chiqadi, server xatolari logi, x-request-id, Server-Timing va o'z log middleware'ingiz.
---

## Konsol qayerga chiqadi

| Kod | `console.log` qayerda ko'rinadi |
|---|---|
| Komponent `<script>` (brauzerda ishlaganda) | Brauzer konsoli |
| `load()`, `src/api`, `src/server` | Terminal (server logi) |
| Komponentning **server render**i | Default — hech qayerda (ikki marta chiqmasligi uchun) |

Server render loglarini ham terminalda ko'rish:

```js title="axelon.config.mjs"
import { defineConfig } from '@axelon/cli/config'
export default defineConfig({ logs: 'all' })
```

## Server xatolari

5xx xatolari avtomatik stderr'ga yoziladi:

```text
[axelon] GET /dashboard (6f1c…) failed: Error: connect ECONNREFUSED 127.0.0.1:5432
    at …
```

4xx (`HttpError` 404, 403…) — kutilgan holat, log qilinmaydi. Fon vazifalari: `[axelon] job "cleanup" failed: …`.

## x-request-id

Har bir javobda `x-request-id` sarlavhasi bor; xuddi shu ID log qatorida va 5xx JSON javobida (`requestId`). Foydalanuvchi xato haqida yozsa, shu ID bo'yicha logdan topasiz. Kodda: `ctx.id`.

## Server-Timing

Sahifa javoblarida `Server-Timing: load;dur=12.40, ssr;dur=3.10` — brauzer DevTools'ining Network → Timing bo'limida ko'rinadi. Development'da pastki burchakdagi **Axelon** paneli ham ko'rsatadi.

## Kirish logi (access log)

Axelon har bir so'rovni o'zi log qilmaydi (production loglarini shishirmaslik uchun). Kerak bo'lsa — middleware:

```js title="src/server/middleware.js"
export default async (ctx, next) => {
  const start = performance.now()
  try {
    await next()
  } finally {
    const line = { t: new Date().toISOString(), id: ctx.id, method: ctx.method, path: ctx.path, status: ctx.res.statusCode, ms: Math.round(performance.now() - start), ip: ctx.ip }
    process.stdout.write(JSON.stringify(line) + '\n')
  }
}
```

JSON qatorlar — Loki, Datadog, CloudWatch kabi tizimlar to'g'ridan-to'g'ri o'qiydi. Parol, token va cookie'larni log qilmang.

## Statistikalar

| Manba | |
|---|---|
| `cache.metrics` | Kesh hit/miss, o'chirishlar ([Keshlash](/docs/data/caching)) |
| `pulse.metrics()` | HTTP so'rovlar, xatolar, p50/p95 ([PULSE](/docs/data/pulse-advanced)) |
