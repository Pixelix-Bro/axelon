---
title: Atributlar
description: Statik va dinamik atributlar, qisqartma, boolean atributlar, aria-* va data-*, URL xavfsizligi.
---

## Statik atribut

Oddiy HTML'dagidek yoziladi. Qiymat **har doim matn**:

```axl
<template>
  <input type="email" placeholder="Email" maxlength="254" />
</template>
```

## Dinamik atribut — `:`

Atribut nomi oldiga `:` qo'yilsa, qiymat **JavaScript ifodasi** bo'ladi:

```axl
<script>
import { state } from '@axelon/core'
const user = state({ id: 7, avatar: '/u/7.png', name: 'Ada' })
const size = 48
</script>

<template>
  <a :href="'/users/' + user.value.id">
    <img :src="user.value.avatar" :alt="user.value.name" :width="size" :height="size" />
  </a>
</template>
```

Qiymat o'zgarsa, faqat shu atribut yangilanadi.

::: warning Qo'shtirnoq ichidagi qo'shtirnoq
Atribut qiymati `"…"` ichida bo'lgani uchun JavaScript satrlari uchun bittalik qo'shtirnoq `'…'` yoki backtick `` `…` `` ishlatiladi: `:title="'Salom, ' + name"`.
:::

## Qisqartma

Atribut nomi va o'zgaruvchi nomi bir xil bo'lsa, qiymatni yozmasa ham bo'ladi:

```axl
<script>
const title = 'Yordam'
const href = '/help'
</script>

<template>
  <a :href :title>Yordam</a>
  <!-- xuddi shu: <a :href="href" :title="title"> -->
</template>
```

Komponent prop'larida ham ishlaydi: `<UserCard :user />` ≡ `<UserCard :user="user" />`.

## Qiymatlar qanday yoziladi

| Qiymat | Oddiy atribut | `aria-*`, `data-*` |
|---|---|---|
| `'matn'`, `42` | `title="matn"` | `data-id="42"` |
| `true` | `title=""` | `aria-expanded="true"` |
| `false` | atribut **olib tashlanadi** | `aria-expanded="false"` |
| `null` / `undefined` | atribut olib tashlanadi | atribut olib tashlanadi |

`aria-*` va `data-*` atributlari (shuningdek `draggable`, `spellcheck`, `contenteditable`, `translate`) uchun `true`/`false` matn bo'lib yoziladi — chunki ular aynan `"true"`/`"false"` qiymatini kutadi:

```axl
<script>
import { state } from '@axelon/core'
const open = state(false)
function toggle() { open.value = !open.value }
</script>

<template>
  <button :aria-expanded="open.value" aria-controls="menu" on:click="toggle">Menyu</button>
  <ul id="menu" :data-open="open.value" :hidden="!open.value">
    <li>Bosh sahifa</li>
  </ul>
</template>
```

## Boolean atributlar

`disabled`, `checked`, `hidden`, `required`, `readonly`, `selected`, `multiple`, `open`, `autoplay`, `loop`, `muted`, `controls`, `playsinline` va boshqalar — **bor/yo'q** atributlari:

```axl
<script>
import { state } from '@axelon/core'
const busy = state(false)
</script>

<template>
  <!-- statik: har doim o'chiq -->
  <button disabled>Saqlash</button>
  <!-- dinamik: busy bo'lsa o'chiq -->
  <button :disabled="busy.value">Saqlash</button>
</template>
```

`:disabled="false"` bo'lsa atribut umuman yozilmaydi (HTML'da `disabled="false"` ham o'chiq bo'lardi — Axelon buni to'g'ri hal qiladi).

## class va style

`:class` va `:style` matn, massiv yoki obyekt qabul qiladi. Bitta class yoki xususiyat uchun `class:` va `style:` qulayroq. Batafsil: [class va style](/docs/syntax/class-style).

## URL xavfsizligi

`href`, `src`, `action`, `formaction`, `poster` kabi URL atributlarida xavfli protokollar avtomatik bloklanadi — serverda ham, brauzerda ham:

| Qiymat | Natija |
|---|---|
| `https://…`, `/path`, `#id`, `mailto:` | O'zgarishsiz |
| `javascript:…`, `vbscript:…` | **Bloklanadi** (atribut yozilmaydi) |
| `data:image/png;base64,…` | Rasm uchun ruxsat |
| `data:text/html,…` | **Bloklanadi** |

```axl
<script>
const link = 'javascript:alert(1)'
</script>

<template>
  <a :href="link">Bosing</a>
  <!-- natija: <a>Bosing</a> -->
</template>
```

## Inline handler'lar taqiqlangan

`onclick="…"` va `:onclick="…"` — kompilyatsiya xatosi. Hodisalar faqat `on:` orqali ulanadi. Bu CSP bilan ishlash va XSS'dan himoya uchun muhim. Batafsil: [Hodisalar](/docs/syntax/events).

## Takroriy atribut

Bir elementda bitta atribut ikki marta yozilsa — `AXL1201`. `:value` va `bind:value` birga yozilsa — `AXL3001`.

## Komponentlarga uzatilgan atributlar

Komponentga uzatilgan, lekin prop sifatida e'lon qilinmagan atributlar (`class`, `id`, `aria-label` …) komponentning **asosiy (root) elementiga** o'tadi. Buni o'chirish: komponentning `<config>` ida `{ "inheritAttrs": false }`. Batafsil: [Props](/docs/components/props).
