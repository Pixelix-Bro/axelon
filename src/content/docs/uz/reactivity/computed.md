---
title: Hisoblangan qiymat computed()
description: Boshqa holatdan hisoblanadigan, kesh qilinadigan va faqat kerak bo'lganda qayta hisoblanadigan qiymatlar.
---

`computed(() => …)` — boshqa reaktiv qiymatlardan **hisoblanadigan** qiymat. U kesh qilinadi: bog'liq qiymatlar o'zgarmaguncha funksiya qayta chaqirilmaydi.

```axl
<script>
import { state, computed } from '@axelon/core'
const items = state([{ id: 1, price: 12000, qty: 2 }, { id: 2, price: 5000, qty: 1 }])
const total = computed(() => items.value.reduce((sum, i) => sum + i.price * i.qty, 0))
const formatted = computed(() => total.value.toLocaleString('en-US') + " so'm")
</script>

<template>
  <p>Jami: {{ formatted.value }}</p>
</template>
```

## Xususiyatlari

| | |
|---|---|
| Faqat o'qish | `total.value = 5` — xato |
| Dangasa | Hech kim o'qimasa, hisoblanmaydi |
| Kesh | Bir necha marta o'qilsa ham bir marta hisoblanadi |
| Aniq bog'lanish | Funksiya ichida **o'qilgan** qiymatlargagina bog'lanadi |
| Zanjir | `computed` boshqa `computed` dan hisoblanishi mumkin |

## Shartli bog'lanish

Bog'lanishlar har safar qayta yig'iladi — funksiya hozir o'qigan qiymatlargina kuzatiladi:

```js
import { state, computed } from '@axelon/core'
const showFull = state(false)
const first = state('Ada')
const last = state('Lovelace')
const name = computed(() => (showFull.value ? `${first.value} ${last.value}` : first.value))
// showFull false bo'lsa, last o'zgarishi name ni qayta hisoblatmaydi
```

## Qachon computed, qachon funksiya

| Vaziyat | Tavsiya |
|---|---|
| Ko'p joyda o'qiladi yoki og'ir hisob (filtrlash, saralash) | `computed` |
| Arzon va bir joyda | Template'da ifoda yoki oddiy funksiya |
| Argument kerak (`priceOf(item)`) | Oddiy funksiya |

## Yon ta'sir yozmang

`computed` ichida faqat qiymat hisoblang. `fetch`, `console.log`, DOM o'zgartirish yoki boshqa `state` ga yozish — [`effect` / `watch`](/docs/reactivity/effects) ishi.

## Serverda

`computed` serverda ham ishlaydi — template uni o'qiganda hisoblanadi va natija HTML'ga yoziladi.
