---
title: Hayot sikli
description: onInit, onMount, onUpdate, onDestroy va onError — qachon ishlaydi, serverda qaysilari bajariladi va tozalash.
---

![](/docs-img/hydration.svg "Komponent serverda HTML bo'lib tayyorlanadi, brauzerda esa jonlanadi — onMount shu paytda ishlaydi")

| Hook | Qachon | Serverda |
|---|---|---|
| `onInit(fn)` | `<script>` bajarilgandan so'ng darhol | **Ha** |
| `onMount(fn)` | Komponent DOM'ga chiqqandan keyin (hydration yoki birinchi render) | Yo'q |
| `onUpdate(fn)` | Komponentning DOM'i reaktiv yangilangandan keyin | Yo'q |
| `onDestroy(fn)` | Komponent olib tashlanganda | Yo'q |
| `onError(fn)` | Ichki komponentlarda xato bo'lganda | Ha |

```axl
<script>
import { state, onInit, onMount, onUpdate, onDestroy } from '@axelon/core'
const count = state(0)
let timer

onInit(() => console.log('setup tugadi'))           // serverda ham
onMount(() => {                                       // faqat brauzerda
  timer = setInterval(() => { count.value += 1 }, 1000)
})
onUpdate(() => console.log('DOM yangilandi:', count.value))
onDestroy(() => clearInterval(timer))
</script>

<template>
  <p>{{ count.value }} soniya</p>
</template>
```

## onMount — brauzer API'lari uchun

`window`, `document`, `localStorage`, `IntersectionObserver`, `<canvas>` — bularning hammasi faqat brauzerda bor. Ularni `onMount` ichida ishlating:

```axl
<script>
import { state, onMount } from '@axelon/core'
const theme = state('dark')
onMount(() => {
  theme.value = localStorage.getItem('theme') ?? 'dark'
})
</script>

<template>
  <p>Mavzu: {{ theme.value }}</p>
</template>
```

::: warning Setup ichida brauzer API'si
`<script>` ning yuqori qismida `localStorage.getItem(…)` yozilsa, server render paytida "localStorage is not defined" xatosi bo'ladi. `onMount` dan foydalaning yoki [`usePlatform()`](/docs/reference/api) bilan tekshiring.
:::

## Tozalash — onDestroy

Taymer, global hodisa tinglovchisi, WebSocket, observer — ochgan narsangizni `onDestroy` da yoping. Aks holda komponent yo'qolgandan keyin ham ishlashda davom etadi (xotira oqishi).

```axl
<script>
import { onMount, onDestroy } from '@axelon/core'
const onKey = (e) => { if (e.key === 'Escape') console.log('Esc') }
onMount(() => addEventListener('keydown', onKey))
onDestroy(() => removeEventListener('keydown', onKey))
</script>

<template><p>Esc tugmasini bosing</p></template>
```

`effect()` va `watch()` komponent ichida yaratilsa, komponent bilan birga **avtomatik** to'xtaydi — ular uchun `onDestroy` shart emas.

## onError — xatolarni ushlash

`onError` ichki komponentlardagi xatolarni ushlaydi. `true` qaytarsa, xato "hal qilingan" hisoblanadi va yuqoriga ko'tarilmaydi:

```axl
<script>
import { state, onError } from '@axelon/core'
import Chart from './Chart.axl'
const failed = state(false)
onError((error) => {
  console.error('Chart xatosi:', error)
  failed.value = true
  return true
})
</script>

<template>
  <if condition="failed.value">
    <p>Grafikni chizib bo'lmadi.</p>
    <else><Chart /></else>
  </if>
</template>
```

## Tartib

Ota komponentning `<script>` i va `onInit` i bola komponentlarnikidan **oldin** bajariladi: bolalar otaning template'i chizilayotganda yaratiladi. Ota va bolalarning `onMount` lari bir-biriga tayanmasligi kerak — umumiy ma'lumotni props yoki [kontekst](/docs/components/context) orqali uzating.

## Asinxron ishlar

`onMount(async () => …)` ishlaydi, lekin komponent o'chirilganini tekshiring yoki `AbortController` ishlating. Ma'lumot yuklash uchun [`resource()`](/docs/reactivity/resource) qulayroq: u bekor qilishni o'zi bajaradi.
