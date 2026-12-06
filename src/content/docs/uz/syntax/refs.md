---
title: DOM havolalari ref
description: ref() bilan DOM elementiga to'g'ridan-to'g'ri murojaat — fokus, o'lchash, scroll, canvas va uchinchi tomon kutubxonalari.
---

Ba'zan DOM elementining o'ziga murojaat kerak bo'ladi: fokus qo'yish, o'lchamini olish, scroll qilish, `<canvas>` ga chizish yoki boshqa kutubxonani ulash. Buning uchun `ref`.

```axl
<script>
import { ref, onMount } from '@axelon/core'
const input = ref()
onMount(() => input.value?.focus())
</script>

<template>
  <input ref="input" placeholder="Sahifa ochilganda fokus shu yerda" />
</template>
```

1. `<script>` da `const input = ref()` — bo'sh havola.
2. Template'da `ref="input"` — **nom** yoziladi (`:ref` emas).
3. `input.value` — DOM element. U **faqat brauzerda** va komponent ekranga chiqqandan keyin to'ladi.

::: warning Serverda ref bo'sh
Server render paytida DOM yo'q, shuning uchun `ref.value` — `undefined`. Elementga faqat `onMount`, hodisa handler'lari yoki `effect` ichida murojaat qiling va `?.` ishlating.
:::

## Hodisa ichida

```axl
<script>
import { ref } from '@axelon/core'
const list = ref()
function toTop() { list.value?.scrollTo({ top: 0, behavior: 'smooth' }) }
</script>

<template>
  <div ref="list" class="scroll-box">…uzun ro'yxat…</div>
  <button on:click="toTop">Yuqoriga</button>
</template>

<style scoped>
.scroll-box { max-height: 200px; overflow: auto; }
</style>
```

## O'lchash

```axl
<script>
import { ref, state, onMount, onDestroy } from '@axelon/core'
const box = ref()
const width = state(0)
let observer
onMount(() => {
  observer = new ResizeObserver(([entry]) => { width.value = Math.round(entry.contentRect.width) })
  if (box.value) observer.observe(box.value)
})
onDestroy(() => observer?.disconnect())
</script>

<template>
  <div ref="box" class="card">Kenglik: {{ width.value }}px</div>
</template>
```

## Canvas

```axl
<script>
import { ref, onMount } from '@axelon/core'
const canvas = ref()
onMount(() => {
  const g = canvas.value?.getContext('2d')
  if (!g) return
  g.fillStyle = '#ff3b30'
  g.fillRect(20, 20, 120, 60)
})
</script>

<template>
  <canvas ref="canvas" width="200" height="100"></canvas>
</template>
```

## Komponentga ref

Komponentga `ref` qo'yilsa, `ref.value` — shu komponentning **asosiy (root) DOM elementi**:

```axl
<script>
import { ref, onMount } from '@axelon/core'
import Card from '../components/Card.axl'
const card = ref()
onMount(() => card.value?.scrollIntoView({ behavior: 'smooth' }))
</script>

<template>
  <Card ref="card">…</Card>
</template>
```

## Tsikl ichida

Har bir element uchun alohida havola kerak bo'lsa, hodisadagi `$event.currentTarget` dan foydalaning yoki `data-*` atribut bilan topib oling:

```axl
<script>
const items = [{ id: 1, t: 'A' }, { id: 2, t: 'B' }]
function pulse(e) { e.currentTarget.animate([{ transform: 'scale(1.05)' }, { transform: 'none' }], 200) }
</script>

<template>
  <for each="it in items" key="it.id">
    <button on:click="pulse($event)">{{ it.t }}</button>
  </for>
</template>
```

## Qachon ref ishlatmaslik kerak

Matn, class, atribut va ko'rinishni o'zgartirish uchun ref **kerak emas** — buni template qiladi (`{{ }}`, `:attr`, `class:`, `<if>`). ref'ni faqat DOM API kerak bo'lganda ishlating.
