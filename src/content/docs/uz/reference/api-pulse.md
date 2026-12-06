---
title: "@axelon/pulse API"
description: PULSE HTTP mijozining metodlari, sozlamalari, javob va xato turlari, serverga oid eksportlar.
---

```js
import { pulse, isPulseError } from '@axelon/pulse'
import { requestClient, parallel } from '@axelon/pulse/ssr'   // faqat server
```

## Metodlar

| | |
|---|---|
| `pulse.get(url, opts)` · `head` · `options` · `delete` | Tanasiz |
| `pulse.post(url, body, opts)` · `put` · `patch` | Tana bilan (obyekt → JSON) |
| `pulse.request({ method, url, … })` | Umumiy |
| `pulse.upload(url, fayl, opts)` | `onUploadProgress` bilan |
| `pulse.download(url, opts)` | `{ data: Blob, filename, size, type, response }`, `onDownloadProgress`, `maxResponseSize` |
| `pulse.stream(url, opts)` | `data` — `ReadableStream` |
| `pulse.create(defaults)` · `extend(defaults)` | Yangi mijoz |
| `pulse.use(middleware)` · `interceptors.request/response.use()` | Kengaytirish |
| `pulse.metrics()` · `resetMetrics()` · `close()` | Statistika, tozalash, ulanishlarni yopish |

## Asosiy sozlamalar

| | Default |
|---|---|
| `baseURL`, `headers`, `query` | — |
| `timeout` | 30 000 ms (serverda 10 000) |
| `retry` | `2` yoki `{ limit, methods, statusCodes, backoff, respectRetryAfter }` |
| `cache` | brauzerda yoqilgan (`Cache-Control`, `ETag`) |
| `dedupe` | `true` |
| `responseType` | Content-Type bo'yicha |
| `throwHttpErrors` | `true` |
| `idempotencyKey` | `false` |
| `queue` | `{ concurrency, rate: { limit, interval }, maxQueue }` |
| `signal` | — |
| `debug`, `trace` | — |
| `ssrf` (Node) | ichki manzillar bloklanadi; `allowHosts` |

## Javob

`{ data, status, ok, headers, url, fromCache, stale, attempts, duration }`.

## Xato

`PulseError`: `kind` (`http`, `network`, `timeout`, `abort`, `parse`, `serialize`, `validation`, `security`, `queue`, `transport`), `method`, `url` (maxfiy qismlari yashirilgan), `status`, `statusText`, `attempt`, `duration`, `code`, `response`. Tekshirish: `isPulseError(e)`.

## Server

| | |
|---|---|
| `requestClient(event, opts?)` | So'rov uchun mijoz: nisbiy URL → shu ilova, cookie faqat o'zingizga |
| `parallel({ a: p1, b: p2 })` | Hammasi bir vaqtda, natija obyekt |
| `@axelon/pulse/node` | SSRF xavfsiz Node transporti |

Qo'llanma: [PULSE](/docs/data/pulse), [Ilg'or](/docs/data/pulse-advanced).
