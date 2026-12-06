---
title: "Hodisalar (on:)"
description: on:click va boshqa DOM hodisalari, handler yozish usullari, $event, modifikatorlar, klaviatura tugmalari.
---

## Asosiy yozuv

`on:hodisa="handler"` — elementga hodisa tinglovchisini ulaydi:

```axl
<script>
import { state } from '@axelon/core'
const count = state(0)
function inc() {
  count.value += 1
}
</script>

<template>
  <button on:click="inc">{{ count.value }}</button>
</template>
```

Har qanday DOM hodisasi ishlaydi: `click`, `input`, `change`, `submit`, `keydown`, `keyup`, `focus`, `blur`, `pointerdown`, `mouseenter`, `scroll`, `toggle` va hokazo.

## Handler'ning ikki xil yozilishi

**1. Funksiya nomi (yo'li)** — funksiya hodisa obyekti bilan chaqiriladi:

```axl
<script>
function onInput(e) {
  console.log(e.target.value)
}
const form = { submit(e) { e.preventDefault() } }
</script>

<template>
  <input on:input="onInput" />
  <form on:submit="form.submit"><button>Yuborish</button></form>
</template>
```

**2. Bitta chaqiruv** — argumentlarni o'zingiz berasiz. Hodisa obyekti `$event` nomi bilan mavjud:

```axl
<script>
import { state } from '@axelon/core'
const items = state([{ id: 1, title: 'Olma' }, { id: 2, title: 'Nok' }])
function remove(id, e) {
  items.value = items.value.filter(i => i.id !== id)
  console.log('bosilgan tugma:', e.currentTarget)
}
</script>

<template>
  <ul>
    <for each="item in items.value" key="item.id">
      <li>{{ item.title }} <button on:click="remove(item.id, $event)">×</button></li>
    </for>
  </ul>
</template>
```

::: danger Arrow funksiya yozib bo'lmaydi
`on:click="() => count.value++"` yoki `on:click="count.value++"` — **xato** (`AXL2103` / `AXL2101`). Handler'da faqat funksiya nomi yoki bitta chaqiruv bo'ladi. Mantiq `<script>` da yoziladi.
:::

## Modifikatorlar

Nuqta bilan qo'shiladi va ketma-ket yozilishi mumkin:

| Modifikator | Ma'nosi |
|---|---|
| `.prevent` | `event.preventDefault()` — masalan, forma sahifani qayta yuklamaydi |
| `.stop` | `event.stopPropagation()` — hodisa ota elementlarga o'tmaydi |
| `.once` | Faqat birinchi marta ishlaydi |
| `.capture` | Capture bosqichida tinglaydi |
| `.passive` | `passive: true` — scroll/touch uchun tezroq |
| `.self` | Faqat hodisa aynan shu elementning o'zida bo'lsa (bolalaridan emas) |

```axl
<script>
function save() { /* … */ }
function close() { /* … */ }
function onScroll() { /* … */ }
</script>

<template>
  <form on:submit.prevent="save">
    <button type="submit">Saqlash</button>
  </form>
  <div class="overlay" on:click.self="close">
    <div class="dialog">Ichkariga bosish oynani yopmaydi</div>
  </div>
  <div class="list" on:scroll.passive="onScroll">…</div>
  <button on:click.once="save">Faqat bir marta</button>
</template>
```

## Klaviatura tugmalari

`keydown` va `keyup` uchun tugma modifikatorlari:

| Modifikator | Tugma |
|---|---|
| `.enter` | Enter |
| `.esc` | Escape |
| `.space` | Probel |
| `.tab` | Tab |
| `.up` `.down` `.left` `.right` | Strelkalar |
| `.delete` | Delete va Backspace |

Tizim tugmalari (birga bosilgan bo'lishi kerak): `.ctrl`, `.shift`, `.alt`, `.meta` (macOS'da ⌘).

```axl
<script>
function search() {}
function clear() {}
function save() {}
function next() {}
</script>

<template>
  <input on:keydown.enter="search" on:keydown.esc="clear" />
  <textarea on:keydown.ctrl.enter="save"></textarea>
  <input on:keydown.down.prevent="next" />
</template>
```

## Komponent hodisalari

Komponent `emit()` bilan o'z hodisasini chiqaradi, ota komponent esa xuddi DOM hodisasi kabi `on:` bilan tinglaydi. Bu holda handler'ga hodisa obyekti emas, **emit qilingan qiymat** beriladi:

```axl
<script>
import Counter from './Counter.axl'
function changed(value) {
  console.log('yangi qiymat:', value)
}
</script>

<template>
  <Counter on:change="changed" />
</template>
```

Batafsil: [Komponent hodisalari](/docs/components/events).

## Global hodisalar (window, document)

`window` yoki `document` hodisalari uchun teg yo'q — `onMount` ichida ulab, `onDestroy` da uzing:

```axl
<script>
import { state, onMount, onDestroy } from '@axelon/core'
const width = state(0)
const onResize = () => { width.value = innerWidth }
onMount(() => {
  onResize()
  addEventListener('resize', onResize)
})
onDestroy(() => removeEventListener('resize', onResize))
</script>

<template>
  <p>Oyna kengligi: {{ width.value }}px</p>
</template>
```

::: note Serverda hodisalar yo'q
Server HTML yuboradi — unda hech qanday `onclick` atributi bo'lmaydi. Hodisalar brauzerda, hydration paytida ulanadi. Shuning uchun sahifa qat'iy CSP bilan ishlaydi.
:::
