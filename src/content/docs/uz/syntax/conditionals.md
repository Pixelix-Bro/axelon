---
title: Shartlar <if>
description: <if>, <else-if> va <else> bilan elementlarni ko'rsatish yoki yashirish; hidden atributidan farqi.
---

## Asosiy yozuv

```axl
<script>
import { state } from '@axelon/core'
const loggedIn = state(false)
function toggle() { loggedIn.value = !loggedIn.value }
</script>

<template>
  <if condition="loggedIn.value">
    <p>Xush kelibsiz!</p>
  </if>
  <button on:click="toggle">Kirish / chiqish</button>
</template>
```

`condition` — oddiy JavaScript ifodasi. Rost bo'lsa, ichidagi kontent DOM'ga qo'shiladi, yolg'on bo'lsa olib tashlanadi.

## else-if va else

`<else-if>` va `<else>` teglari `<if>` ning **ichida**, oxirida yoziladi:

```axl
<script>
import { state } from '@axelon/core'
const score = state(72)
</script>

<template>
  <if condition="score.value >= 90">
    <p>A'lo</p>
    <else-if condition="score.value >= 70"><p>Yaxshi</p></else-if>
    <else-if condition="score.value >= 50"><p>Qoniqarli</p></else-if>
    <else><p>Qayta topshirish kerak</p></else>
  </if>
</template>
```

| Teg | Qayerda | Atribut |
|---|---|---|
| `<if>` | Istalgan joyda | `condition="…"` (majburiy) |
| `<else-if>` | `<if>` ichida, `<else>` dan oldin | `condition="…"` |
| `<else>` | `<if>` ichida, oxirida, bir marta | — |

::: warning Tartib qoidasi
`<else>` dan keyin `<else-if>` yozilsa yoki `<else>` ikki marta yozilsa — kompilyatsiya xatosi. Xato xabari qaysi qatorda ekanini ko'rsatadi.
:::

## Bir nechta element

`<if>` ichida istalgancha element bo'lishi mumkin — ularni bitta `div` bilan o'rash shart emas:

```axl
<script>
const user = { name: 'Ada', admin: true }
</script>

<template>
  <if condition="user.admin">
    <h2>Admin panel</h2>
    <p>Salom, {{ user.name }}</p>
    <a href="/admin">Boshqaruvga o'tish</a>
  </if>
</template>
```

## if yoki :hidden

| | `<if>` | `:hidden` |
|---|---|---|
| DOM | Element qo'shiladi / olib tashlanadi | Element doim bor, faqat yashiriladi |
| Ichki komponentlar | Yashirilganda yo'q qilinadi (`onDestroy`) | Ishlashda davom etadi |
| Qachon | Kamdan-kam almashadigan yoki og'ir qism | Tez-tez almashadigan (tab, akkordeon) |
| Forma qiymatlari | Qayta ko'rsatilganda tozalanadi | Saqlanib qoladi |

```axl
<script>
import { state } from '@axelon/core'
const tab = state('a')
function show(t) { tab.value = t }
</script>

<template>
  <button on:click="show('a')">A</button>
  <button on:click="show('b')">B</button>
  <section :hidden="tab.value !== 'a'">A bo'limi (input qiymati saqlanadi)</section>
  <section :hidden="tab.value !== 'b'">B bo'limi</section>
</template>
```

## Shart ichida komponentlar va tsikllar

`<if>`, `<for>`, `<await>` va komponentlar ixtiyoriy ichma-ich yoziladi:

```axl
<script>
import { state } from '@axelon/core'
const items = state([{ id: 1, title: 'Olma' }])
</script>

<template>
  <if condition="items.value.length > 0">
    <ul>
      <for each="item in items.value" key="item.id"><li>{{ item.title }}</li></for>
    </ul>
    <else><p>Bo'sh</p></else>
  </if>
</template>
```

Ro'yxat bo'shligini tekshirish uchun alohida `<if>` shart emas — [`<for>`](/docs/syntax/loops) ichidagi `<empty>` qulayroq.

## Server va brauzer

Server shartni hisoblab, faqat to'g'ri tarmoqni HTML'ga yozadi. Brauzer hydration paytida shu tarmoqni qabul qiladi. Shart o'zgarganda faqat shu blok almashtiriladi — sahifaning qolgan qismi qayta chizilmaydi.
