---
title: Kuzatish watch()
description: watch() — aniq manbani kuzatish, eski va yangi qiymat, immediate, once va effect'dan farqi.
---

`watch(manba, callback)` — bitta aniq qiymatni kuzatadi va o'zgarganda `callback(yangi, eski)` ni chaqiradi. Callback ichidagi o'qishlar kuzatilmaydi.

```axl
<script>
import { state, watch } from '@axelon/core'
const query = state('')
const log = state([])
watch(() => query.value, (value, previous) => {
  log.value = [...log.value, `"${previous}" → "${value}"`]
})
</script>

<template>
  <input bind:value="query.value" />
  <ul><for each="l, i in log.value" key="i"><li>{{ l }}</li></for></ul>
</template>
```

## Manba

| Manba | Misol |
|---|---|
| `state` yoki `computed` | `watch(count, v => …)` |
| Funksiya | `watch(() => user.value.id, id => …)` |
| Bir nechta qiymat | `watch(() => [page.value, size.value], ([p, s]) => …)` |

## Sozlamalar

| Sozlama | Ma'nosi |
|---|---|
| `immediate: true` | Birinchi qiymat bilan ham darhol chaqiriladi (`previous` — `undefined`) |
| `once: true` | Bir marta chaqirilgandan keyin to'xtaydi |
| `flush` | `'pre'` · `'post'` · `'sync'` — [effektlardagidek](/docs/reactivity/effects) |

```js
import { state, watch } from '@axelon/core'
const token = state(null)
watch(() => token.value, t => console.log('birinchi token:', t), { once: true })
```

## Tozalash va bekor qilish

Callback uchinchi argument oladi — `signal` va `onCleanup`. Yangi o'zgarish kelganda oldingi ish bekor bo'ladi:

```js
import { state, watch } from '@axelon/core'
const city = state('Tashkent')
const weather = state(null)
watch(() => city.value, async (name, _old, { signal }) => {
  const res = await fetch(`/api/weather?city=${encodeURIComponent(name)}`, { signal })
  if (!signal.aborted) weather.value = await res.json()
}, { immediate: true })
```

## effect yoki watch

| | `effect` | `watch` |
|---|---|---|
| Nimani kuzatadi | Ichida o'qilgan hamma narsani | Faqat manbani |
| Eski qiymat | Yo'q | Bor |
| Birinchi ishga tushish | Darhol | O'zgarishda (yoki `immediate`) |
| Serverda | Ishlamaydi | Ishlamaydi |

To'xtatish: `const stop = watch(…); stop()`. Komponent ichida — avtomatik.
