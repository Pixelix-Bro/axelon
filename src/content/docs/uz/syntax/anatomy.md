---
title: .axl fayl tuzilishi
description: Komponent fayli to'rtta bo'limdan iborat — script, template, style va config. Har birining qoidalari.
---

`.axl` fayl — bitta komponent. Unda eng ko'pi bilan **to'rtta** yuqori darajadagi bo'lim bo'ladi va har biri faqat **bir marta** yoziladi:

```axl title="src/components/Greeting.axl"
<script lang="ts">
import { state } from '@axelon/core'

const props = defineProps<{ name: string }>()
const waved = state(false)

function wave() {
  waved.value = true
}
</script>

<template>
  <div class="greeting">
    <p>Salom, {{ props.name }}!</p>
    <button on:click="wave">{{ waved.value ? '👋' : 'Qo\'l silkitish' }}</button>
  </div>
</template>

<style scoped>
.greeting { padding: 16px; border-radius: 12px; }
</style>

<config>
{ "name": "Greeting" }
</config>
```

| Bo'lim | Majburiymi | Vazifasi |
|---|---|---|
| `<script>` | Yo'q | JavaScript yoki TypeScript: holat, funksiyalar, importlar |
| `<template>` | Yo'q* | HTML ko'rinishi: `{{ }}`, `on:`, `bind:`, `<if>`, `<for>` … |
| `<style>` | Yo'q | CSS. `scoped` bo'lsa faqat shu komponentga ta'sir qiladi |
| `<config>` | Yo'q | Statik JSON: render rejimi, SEO, hydration |

\* Template'siz komponent hech narsa chizmaydi; amalda deyarli har doim bo'ladi.

::: danger Bo'limlardan tashqarida hech narsa bo'lmaydi
Yuqori darajada faqat shu to'rtta teg bo'lishi mumkin. Boshqa matn yoki teg — xato `AXL1001` / `AXL1004`. Bitta bo'lim ikki marta yozilsa — `AXL1003`. Bo'limlarning tartibi muhim emas, lekin odatda `script → template → style → config`.
:::

## script

```axl
<script lang="ts">
import { state, computed } from '@axelon/core'
import Card from './Card.axl'

const props = defineProps<{ title: string }>()
const count = state(0)
const label = computed(() => `${props.title}: ${count.value}`)
</script>

<template>
  <Card>{{ label.value }}</Card>
</template>
```

- `lang="ts"` — TypeScript. Yozilmasa — JavaScript. Loyiha qaysi tilda yaratilgan bo'lsa, hamma komponentlar shu tilda bo'ladi.
- Bu oddiy JavaScript. Yangi til yoki maxsus kalit so'zlar yo'q.
- `import` va `export` — modul darajasida, **bir marta** bajariladi.
- Qolgan hamma kod **har bir komponent nusxasi uchun alohida** bajariladi. Serverda har bir so'rov o'z nusxasini oladi, shuning uchun foydalanuvchilar holati bir-biriga aralashmaydi.
- `defineProps()` va `defineEmits()` — kompilyator makroslari, import qilinmaydi.
- Yuqori darajada `await` yozib bo'lmaydi (`AXL2401`). Asinxron ma'lumot uchun [`resource()`](/docs/reactivity/resource) yoki sahifada [`load()`](/docs/data/load) ishlatiladi.

Batafsil: [Komponent asoslari](/docs/components/basics).

## template

Template — HTML'ning kengaytmasi. Uch xil qo'shimcha bor:

1. **Ifodalar**: `{{ count.value }}` matn sifatida, `:title="expr"` atribut sifatida.
2. **Direktivalar**: `on:click`, `bind:value`, `class:active`, `style:color`, `ref`, `unsafe:html`.
3. **Boshqaruv teglari**: `<if>`, `<else-if>`, `<else>`, `<for>`, `<empty>`, `<await>`, `<pending>`, `<then>`, `<catch>`, `<slot>`, `<fill>`.

Template ichida `<script>` va `<style>` teglari taqiqlangan (`AXL1105`) — ular yuqori darajadagi bo'limlarda yoziladi.

## style

```axl
<template><p class="note">Faqat shu komponentdagi .note</p></template>

<style scoped>
.note { color: rebeccapurple; }
:global(body.dark) .note { color: plum; }
</style>
```

- `scoped` bo'lsa, selektorlar faqat shu komponent elementlariga tegadi.
- `scoped` bo'lmasa — CSS global.
- `lang="scss"` — SCSS (`sass` paketi o'rnatilgan bo'lishi kerak).

Batafsil: [Scoped CSS](/docs/styling/scoped-css).

## config

Statik JSON — kompilyatsiya vaqtida o'qiladi. Unda o'zgaruvchi yoki funksiya bo'lmaydi:

```axl
<template><h1>Narxlar</h1></template>

<config>
{
  "title": "Narxlar",
  "description": "Tariflar va narxlar ro'yxati",
  "render": "ssg"
}
</config>
```

Ruxsat etilgan kalitlar ro'yxati: [`<config>` bo'limi](/docs/syntax/config).

## Izohlar

- `<script>` ichida — oddiy JavaScript izohlari: `//` va `/* */`.
- `<template>` ichida — HTML izohi: `<!-- … -->`. Ular brauzerga yuborilmaydi.
- `<style>` ichida — `/* */`.

## Fayl nomi va komponent nomi

Komponent fayl nomi bo'yicha import qilinadi va template'da **PascalCase** teg bo'lib ishlatiladi:

```axl
<script>
import UserCard from './UserCard.axl'
</script>

<template>
  <UserCard />
</template>
```

Kichik harf bilan boshlangan teg (`<div>`, `<button>`) — oddiy HTML element. Katta harf bilan boshlangan teg import qilinmagan bo'lsa — xato `AXL2104`. Istisno: [`<Image>`](/docs/media/image), [`<Video>`](/docs/media/video), `<VideoPlayer>` va `<VideoStudio>` ichki komponentlar — import qilinmaydi.
