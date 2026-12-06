---
title: PULSE — HTTP mijoz
description: @axelon/pulse — get/post, xatolar, timeout, qayta urinish, kesh, dedupe va serverda requestClient.
---

![](/docs-img/pulse-pipeline.svg "So'rov PULSE quvuridan o'tadi: interceptor → kesh → navbat → transport → retry")

`@axelon/pulse` — brauzer va server uchun bitta HTTP mijoz. Oddiy `fetch` ustiga timeout, qayta urinish, kesh, bir xil so'rovlarni birlashtirish va xavfsizlik qo'shadi.

```js
import { pulse } from '@axelon/pulse'

const { data } = await pulse.get('/api/users', { query: { page: 2, tags: ['a', 'b'] } })
await pulse.post('/api/users', { name: 'Ada' })          // obyekt → JSON
await pulse.delete('/api/users/42')
```

## Javob

`await pulse.get(url)` qaytaradi:

| Maydon | |
|---|---|
| `data` | `Content-Type` ga qarab: JSON → obyekt, matn → string, boshqa → baytlar |
| `status`, `ok`, `headers`, `url` | Odatiy |
| `fromCache`, `stale` | Keshdan kelganmi |
| `attempts`, `duration` | Necha urinish, qancha vaqt |

`responseType: 'text' | 'json' | 'blob' | 'arrayBuffer' | 'bytes' | 'stream'` bilan aniq tur tanlang.

## Xatolar

2xx bo'lmagan javob `PulseError` tashlaydi. Har bir xatoning bitta `kind` i bor:

```js
import { pulse, isPulseError } from '@axelon/pulse'

try {
  await pulse.get('/api/orders')
} catch (e) {
  if (isPulseError(e) && e.kind === 'http' && e.status === 401) location.href = '/login'
  else if (isPulseError(e) && e.kind === 'timeout') console.warn('Server javob bermadi')
  else throw e
}
```

| `kind` | Qachon |
|---|---|
| `http` | Javob keldi, lekin 4xx/5xx (`e.status`, `e.response.data`) |
| `network` | Ulanib bo'lmadi |
| `timeout` | Vaqt tugadi (default 30 s) |
| `abort` | `signal` bilan bekor qilindi |
| `parse`, `serialize`, `validation` | Ma'lumot muammosi |
| `security` | Taqiqlangan manzil yoki sarlavha |
| `queue`, `transport` | Navbat to'lgan, transport xatosi |

Xatolarni tashlamasdan olish: `throwHttpErrors: false`.

## O'z mijozingiz

```js title="src/lib/api.js"
import { pulse } from '@axelon/pulse'

export const api = pulse.create({
  baseURL: 'https://api.example.com',
  timeout: 10_000,
  retry: 3,
  headers: { 'x-client': 'web' },
})
```

## Asosiy sozlamalar

| Sozlama | Default | Ma'nosi |
|---|---|---|
| `timeout` | 30 000 ms | So'rov uchun vaqt |
| `retry` | 2 (GET, HEAD, OPTIONS, PUT, DELETE) | 408, 425, 429, 5xx va tarmoq xatolarida qayta urinish, `Retry-After` hurmat qilinadi |
| `cache` | Brauzerda yoqilgan | HTTP kesh: `Cache-Control`, `ETag` → 304 |
| `dedupe` | Yoqilgan | Bir vaqtdagi bir xil GET'lar bitta so'rov bo'ladi |
| `query` | — | `{ page: 2 }` → `?page=2` |
| `json` / `body` | — | Tana; obyekt avtomatik JSON |

## Serverda: requestClient

`load()` ichida har bir so'rov uchun alohida mijoz oling:

```js
import { requestClient, parallel } from '@axelon/pulse/ssr'

export async function load(event) {
  const api = requestClient(event) // nisbiy URL → shu ilova; foydalanuvchi ketsa — to'xtaydi
  return parallel({
    me: api.get('/api/me').then(r => r.data),
    posts: api.get('https://cms.example.com/posts').then(r => r.data), // cookie bu yerga YUBORILMAYDI
  })
}
```

- Tashrif buyuruvchining `cookie`, `authorization`, `accept-language` sarlavhalari **faqat sizning ilovangizga** (va `forwardTo` ro'yxatiga) uzatiladi.
- `parallel({...})` — hammasi bir vaqtda boshlanadi.
- Serverda default timeout — 10 soniya.
- `@axelon/pulse/ssr` va `@axelon/pulse/node` brauzer bundle'idan avtomatik olib tashlanadi.

Ilg'or imkoniyatlar: [PULSE ilg'or](/docs/data/pulse-advanced). To'liq API: [PULSE API](/docs/reference/api-pulse).
