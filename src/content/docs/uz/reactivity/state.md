---
title: Reaktiv holat state()
description: state() — o'zgaruvchan qiymat, .value, obyekt va massivlar bilan ishlash, peek() va taqqoslash.
---

![](/docs-img/reactivity-graph.svg "state o'zgarganda faqat uni o'qigan bog'lanishlar yangilanadi — virtual DOM yo'q")

`state(boshlang'ich)` — reaktiv "quti". Qiymat `.value` orqali o'qiladi va yoziladi. Template yoki `computed` uni o'qisa, qiymat o'zgarganda **faqat o'sha joy** yangilanadi.

```axl
<script>
import { state } from '@axelon/core'
const count = state(0)
function inc() { count.value += 1 }
function reset() { count.value = 0 }
</script>

<template>
  <p>Hisob: {{ count.value }}</p>
  <button on:click="inc">+1</button>
  <button on:click="reset">Nol</button>
</template>
```

## Qiymat turlari

| Tur | Misol | O'zgartirish |
|---|---|---|
| Raqam, matn, boolean | `state(0)`, `state('')`, `state(false)` | `x.value = …` |
| Obyekt | `state({ name: 'Ada', age: 36 })` | `x.value = { ...x.value, age: 37 }` |
| Massiv | `state([])` | `x.value = [...x.value, item]` |
| `null` / `undefined` | `state(null)` | `x.value = user` |
| `Map`, `Set`, `Date` | `state(new Map())` | yangi nusxa: `x.value = new Map(x.value).set(k, v)` |

::: warning Ichini o'zgartirish xabar bermaydi
`user.value.age = 37` yoki `list.value.push(item)` — qiymat **almashmaydi**, faqat ichi o'zgaradi. Bunday o'zgarish ko'rinmaydi. Har doim yangi obyekt yoki massiv bering. Bu qoida reaktivlikni oddiy va oldindan aytib bo'ladigan qiladi.
:::

## Bir xil qiymat

Yangi qiymat eskisiga teng bo'lsa (`Object.is`), hech narsa yangilanmaydi. O'z taqqoslash funksiyangizni berish mumkin:

```js
import { state } from '@axelon/core'
// faqat id o'zgarganda yangilansin
const selected = state({ id: 1, name: 'Ada' }, { equals: (a, b) => a.id === b.id })
```

## peek() — kuzatmasdan o'qish

`computed`, `effect` yoki `watch` ichida qiymatni **bog'lanish yaratmasdan** o'qish kerak bo'lsa — `peek()`:

```js
import { state, effect } from '@axelon/core'
const query = state('')
const lang = state('uz')
effect(() => {
  // faqat query o'zgarganda qayta ishlaydi; lang o'qiladi, lekin kuzatilmaydi
  console.log(query.value, lang.peek())
})
```

## Komponent ichida va tashqarisida

| Qayerda yaratilgan | Kimga tegishli |
|---|---|
| Komponent `<script>` ida | Shu nusxaga; komponent yo'q qilinganda tozalanadi |
| Alohida `.js` modulda | Hammaga umumiy ([Global holat](/docs/reactivity/stores)) |

::: danger Serverda modul darajasidagi state
Server bitta jarayonda barcha foydalanuvchilarga xizmat qiladi. Modulda yaratilgan `state` ga foydalanuvchi ma'lumotini yozmang — u boshqa foydalanuvchilarga ko'rinib qolishi mumkin. Foydalanuvchiga tegishli holat — komponent ichida yoki [kontekstda](/docs/components/context).
:::

## isSignal

Qiymat reaktiv qutimi yoki yo'qligini tekshirish: `isSignal(x)` — `state` va `computed` uchun `true`.

## TypeScript

```ts
import { state } from '@axelon/core'
const user = state<{ id: number; name: string } | null>(null)
```
