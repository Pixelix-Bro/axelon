---
title: Global holat
description: Bir nechta komponent bo'lishadigan holat — modul darajasidagi store, faqat brauzer uchun holat va server xavfsizligi.
---

Bir nechta, bir-biridan uzoq komponentlar bitta holatni bo'lishishi kerak bo'lsa (savat, bildirishnomalar, sidebar ochiq/yopiq), uni **alohida modulda** yarating.

```js title="src/stores/cart.js"
import { state, computed } from '@axelon/core'

const items = state([])

export const cart = {
  items,
  count: computed(() => items.value.reduce((n, i) => n + i.qty, 0)),
  total: computed(() => items.value.reduce((s, i) => s + i.qty * i.price, 0)),
  add(product) {
    const found = items.value.find(i => i.id === product.id)
    items.value = found
      ? items.value.map(i => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
      : [...items.value, { ...product, qty: 1 }]
  },
  remove(id) { items.value = items.value.filter(i => i.id !== id) },
  clear() { items.value = [] },
}
```

```axl title="src/components/CartButton.axl"
<script>
import { cart } from '../stores/cart.js'
</script>

<template>
  <a href="/cart" class="cart">Savat ({{ cart.count.value }})</a>
</template>
```

```axl title="src/components/ProductCard.axl"
<script>
import { cart } from '../stores/cart.js'
const props = defineProps({ product: undefined })
function add() { cart.add(props.product) }
</script>

<template>
  <button on:click="add">Savatga qo'shish</button>
</template>
```

Ikkala komponent bitta `items` ni o'qiydi — biri o'zgartirsa, ikkinchisi darhol yangilanadi.

## Muhim: server

::: danger Modul — barcha foydalanuvchilar uchun bitta
Server bitta Node jarayonida ishlaydi va modul bir marta yuklanadi. Agar server render paytida global store'ga foydalanuvchi ma'lumoti yozilsa, u **boshqa foydalanuvchining sahifasida ko'rinib qolishi** mumkin.
:::

Xavfsiz qoidalar:

| Qoida | |
|---|---|
| Global store'ni faqat **brauzerda** o'zgartiring | hodisa handler'lari, `onMount` |
| Foydalanuvchiga tegishli boshlang'ich ma'lumot | `load()` dan props orqali yoki [kontekst](/docs/components/context) |
| Serverda o'qish mumkin | faqat hammaga bir xil qiymatlar (sozlamalar, konstantalar) |

## Saqlab qolish

Savatni sahifa yangilanganda ham saqlash uchun store'ni `localStorage` bilan bog'lang — faqat brauzerda:

```js title="src/stores/persist.js"
import { watch } from '@axelon/core'

export function persist(signal, key) {
  if (typeof window === 'undefined') return
  try {
    const saved = localStorage.getItem(key)
    if (saved !== null) signal.value = JSON.parse(saved)
  } catch { /* yopiq rejim */ }
  watch(signal, v => { try { localStorage.setItem(key, JSON.stringify(v)) } catch { /* to'lgan */ } })
}
```

`persist(cart.items, 'cart')` ni ildiz layout'ning `onMount` ida chaqiring.
