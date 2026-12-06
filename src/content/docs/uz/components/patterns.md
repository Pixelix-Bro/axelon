---
title: Komponent naqshlari
description: Tajribada sinalgan usullar — kichik komponentlar, nazorat qilinadigan inputlar, kompozitsiya, yuklanish holatlari va qulaylik.
---

## 1. Kichik va bitta vazifali

Komponent bitta narsani qilsin. 150 qatordan oshsa — bo'lishni o'ylang: `TodoList` → `TodoItem` + `TodoForm`.

## 2. Ma'lumot pastga, hodisalar yuqoriga

Holat **bitta joyda** yashaydi (odatda sahifa yoki eng yaqin umumiy ota), bolalar uni props orqali oladi va o'zgarishni hodisa bilan so'raydi:

```axl
<script>
import { state } from '@axelon/core'
import TodoItem from './TodoItem.axl'
const todos = state([{ id: 1, title: 'Hujjat yozish', done: false }])
function toggle(id) { todos.value = todos.value.map(t => (t.id === id ? { ...t, done: !t.done } : t)) }
</script>

<template>
  <ul>
    <for each="t in todos.value" key="t.id"><TodoItem :todo="t" on:toggle="toggle" /></for>
  </ul>
</template>
```

## 3. Nazorat qilinadigan input

Qayta ishlatiladigan input komponenti `value` prop'i va `update:value` hodisasi bilan ishlasin — shunda `bind:value` bilan ishlatiladi ([misol](/docs/components/events)).

## 4. Qobiq komponentlar — slot bilan

Layout, karta, modal — kontentni bilmasin. Faqat slot bersin ([Slotlar](/docs/components/slots)).

## 5. Uch holat: yuklanmoqda, xato, ma'lumot

Tarmoqdan keladigan har qanday ma'lumot uchun uchta holatni ham ko'rsating:

```axl
<script>
import { resource } from '@axelon/core'
const orders = resource(({ signal }) => fetch('/api/orders', { signal }).then(r => r.json()), { key: () => 'orders' })
</script>

<template>
  <await resource="orders">
    <pending><div class="skeleton" aria-busy="true">Yuklanmoqda…</div></pending>
    <then let:list>
      <ul>
        <for each="o in list" key="o.id"><li>#{{ o.id }} — {{ o.total }}</li><empty><li>Buyurtmalar yo'q</li></empty></for>
      </ul>
    </then>
    <catch let:e><p role="alert">Yuklab bo'lmadi: {{ e.message }}</p></catch>
  </await>
</template>
```

## 6. Qulaylik (accessibility)

| Qoida | Misol |
|---|---|
| Bosiladigan narsa — `<button>` | `<div on:click>` emas |
| Ikonka tugma — `aria-label` | `<button aria-label="Yopish">×</button>` |
| Rasm — `alt` | kompilyator `AXL6001` ogohlantiradi |
| `target="_blank"` — `rel="noopener"` | `AXL6002` |
| Holat — `aria-*` | `:aria-expanded="open.value"` → `"true"` / `"false"` |
| Klaviatura | `on:keydown.esc="close"` |

## 7. Serverni unutmang

Komponent avval serverda ishlaydi. `window`/`document` — faqat `onMount` da. Sana va tasodifiy sonlar server bilan brauzerda farq qilsa — hydration ogohlantirishi chiqadi: ularni `onMount` da hisoblang yoki serverdan tayyor qiymat bering.

## 8. Nomlar

`AppHeader`, `UserAvatar`, `OrderTable` — tushunarli, kamida ikki so'z. Hodisalar — fe'l: `close`, `select`, `submit`.
