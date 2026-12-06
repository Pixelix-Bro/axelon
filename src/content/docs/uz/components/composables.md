---
title: Qayta ishlatiladigan mantiq
description: Holat va effektlarni oddiy funksiyalarga ajratish — useX funksiyalari, tozalash va server bilan ishlash.
---

Bir xil mantiq (masalan, oyna o'lchami, debounce qilingan qidiruv, localStorage'dagi qiymat) bir nechta komponentda kerak bo'lsa, uni **oddiy funksiyaga** ajrating. Axelon'da buning uchun maxsus API yo'q — `state`, `computed`, `effect` va hayot sikli hook'lari funksiya ichida ham ishlaydi, agar funksiya komponentning `<script>` ida chaqirilsa.

## Misol: oyna o'lchami

```js title="src/lib/useWindowSize.js"
import { state, onMount, onDestroy } from '@axelon/core'

export function useWindowSize() {
  const width = state(0)
  const height = state(0)
  const update = () => { width.value = innerWidth; height.value = innerHeight }
  onMount(() => { update(); addEventListener('resize', update) })
  onDestroy(() => removeEventListener('resize', update))
  return { width, height }
}
```

```axl
<script>
import { computed } from '@axelon/core'
import { useWindowSize } from '../lib/useWindowSize.js'
const { width } = useWindowSize()
const mobile = computed(() => width.value > 0 && width.value < 768)
</script>

<template>
  <p>{{ mobile.value ? 'Telefon' : 'Katta ekran' }} — {{ width.value }}px</p>
</template>
```

Destrukturlash bu yerda xavfsiz: `width` — `state`, ya'ni "quti"; uning `.value` si reaktiv.

## Misol: localStorage bilan sinxron qiymat

```js title="src/lib/useStored.js"
import { state, watch, onMount } from '@axelon/core'

export function useStored(key, initial) {
  const value = state(initial)
  onMount(() => {
    try {
      const saved = localStorage.getItem(key)
      if (saved !== null) value.value = JSON.parse(saved)
    } catch { /* yopiq rejim yoki buzilgan JSON */ }
    watch(() => value.value, v => {
      try { localStorage.setItem(key, JSON.stringify(v)) } catch { /* to'lgan */ }
    })
  })
  return value
}
```

## Misol: debounce qilingan qidiruv

```js title="src/lib/useDebounced.js"
import { state, watch } from '@axelon/core'

export function useDebounced(source, ms = 300) {
  const out = state(source())
  let timer
  watch(source, v => {
    clearTimeout(timer)
    timer = setTimeout(() => { out.value = v }, ms)
  })
  return out
}
```

```axl
<script>
import { state, resource } from '@axelon/core'
import { useDebounced } from '../lib/useDebounced.js'
const query = state('')
const q = useDebounced(() => query.value, 300)
const results = resource(({ key, signal }) => fetch(`/api/search?q=${encodeURIComponent(key)}`, { signal }).then(r => r.json()), { key: () => q.value })
</script>

<template>
  <input bind:value="query.value" placeholder="Qidirish…" />
  <p>{{ results.value?.length ?? 0 }} ta natija</p>
</template>
```

## Qoidalar

| Qoida | Nima uchun |
|---|---|
| `use…` funksiyalarini `<script>` ning yuqori qismida chaqiring | Hook'lar shu komponentga bog'lanadi |
| Hodisa handler'i yoki `setTimeout` ichida chaqirmang | Joriy komponent yo'q — xato |
| Brauzer API'larini `onMount` ichida ishlating | Server render xavfsiz bo'ladi |
| Qaytariladigan qiymat — `state` / `computed` | Chaqiruvchi reaktivlikni saqlaydi |

`effect` va `watch` komponent ichida yaratilsa, komponent yo'q qilinganda o'zi to'xtaydi.
