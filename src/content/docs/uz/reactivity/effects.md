---
title: Effektlar effect()
description: Holat o'zgarganda yon ta'sir bajarish — effect(), tozalash, AbortSignal, flush va serverdagi xatti-harakat.
---

`effect(fn)` — ichida o'qilgan holat o'zgarganda qayta ishlaydigan funksiya. Yon ta'sirlar uchun: `localStorage` ga yozish, `document.title`, log, tashqi kutubxona bilan sinxronlash.

```axl
<script>
import { state, effect } from '@axelon/core'
const unread = state(3)
effect(() => {
  document.title = unread.value > 0 ? `(${unread.value}) Xabarlar` : 'Xabarlar'
})
function read() { unread.value = 0 }
</script>

<template>
  <button on:click="read">Hammasini o'qildi</button>
</template>
```

::: note Serverda effect ishlamaydi
Server render paytida `effect()` umuman bajarilmaydi — darhol hech narsa qilmaydigan funksiya qaytaradi. Shuning uchun effekt ichida `document`, `window`, `localStorage` dan xavfsiz foydalanish mumkin. Brauzerda effekt komponent yaratilganda bir marta ishlaydi, keyin bog'liq qiymat o'zgarganda.
:::

## Tozalash

Effekt qayta ishlashidan oldin yoki to'xtaganda eski ishni tozalash kerak bo'lsa — funksiya qaytaring yoki `onCleanup` ishlating:

```js
import { state, effect } from '@axelon/core'
const room = state('general')
effect(({ onCleanup }) => {
  const ws = new WebSocket(`wss://example.com/ws?room=${room.value}`)
  onCleanup(() => ws.close())
})
```

## Bekor qilinadigan so'rovlar

Har bir ishga tushirishda yangi `signal` beriladi; effekt qayta ishlaganda yoki to'xtaganda u bekor qilinadi:

```js
import { state, effect } from '@axelon/core'
const id = state(1)
const user = state(null)
effect(async ({ signal }) => {
  const res = await fetch(`/api/users/${id.value}`, { signal })
  if (!signal.aborted) user.value = await res.json()
})
```

Ma'lumot yuklash uchun bu usuldan ko'ra [`resource()`](/docs/reactivity/resource) qulayroq: u yuklanish holati, xato va server render bilan ishlaydi.

## To'xtatish

`effect()` to'xtatish funksiyasini qaytaradi. Komponent ichida yaratilgan effekt komponent bilan birga **avtomatik** to'xtaydi:

```js
import { state, effect } from '@axelon/core'
const n = state(0)
const stop = effect(() => console.log(n.value))
stop() // endi kuzatmaydi
```

## flush

| Qiymat | Qachon ishlaydi |
|---|---|
| `'pre'` (default) | Bir nechta o'zgarish yig'ilib, keyingi mikrotask'da bir marta |
| `'post'` | DOM yangilangandan keyin |
| `'sync'` | Har bir o'zgarishda darhol (kamdan-kam kerak) |

```js
import { state, effect } from '@axelon/core'
const items = state([])
effect(() => { document.querySelector('.list')?.lastElementChild?.scrollIntoView() }, { flush: 'post' })
```

## effect yoki watch

`effect` — ichida **nimani o'qisa**, shuni kuzatadi. Aniq bir qiymatni kuzatish va eski qiymatni olish kerak bo'lsa — [`watch`](/docs/reactivity/watch).
