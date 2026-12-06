---
title: "Misol: hisoblagich"
description: state, computed, hodisalar, class: va klaviatura bilan ishlaydigan hisoblagich.
---

```axl title="src/routes/counter/page.axl"
<script>
import { state, computed } from '@axelon/core'

const count = state(0)
const step = state(1)
const parity = computed(() => (count.value % 2 === 0 ? 'juft' : 'toq'))

function inc() { count.value += step.value }
function dec() { count.value -= step.value }
function reset() { count.value = 0 }
</script>

<config>
{ "title": "Hisoblagich" }
</config>

<template>
  <section class="counter" on:keydown.up="inc" on:keydown.down="dec">
    <h1>Hisoblagich</h1>
    <output class="value" class:negative="count.value < 0" aria-live="polite">{{ count.value }}</output>
    <p class="hint">Bu son {{ parity.value }}.</p>

    <div class="row">
      <button on:click="dec" aria-label="Kamaytirish">−</button>
      <button on:click="reset">Nol</button>
      <button on:click="inc" aria-label="Oshirish">+</button>
    </div>

    <label>Qadam
      <select bind:value="step.value">
        <option :value="1">1</option>
        <option :value="5">5</option>
        <option :value="10">10</option>
      </select>
    </label>
  </section>
</template>

<style scoped>
.counter { max-width: 22rem; margin: 4rem auto; padding: 2rem; text-align: center; border-radius: 20px;
  background: rgba(255, 255, 255, .04); border: 1px solid rgba(255, 255, 255, .08); backdrop-filter: blur(14px); }
.value { display: block; font-size: 4rem; font-weight: 800; color: #ff2d20; text-shadow: 0 0 28px rgba(255, 45, 32, .45); }
.value.negative { color: #a1a1aa; text-shadow: none; }
.row { display: flex; gap: .5rem; justify-content: center; margin: 1rem 0; }
button { min-width: 3rem; padding: .6rem 1rem; border-radius: 12px; border: 1px solid rgba(255, 255, 255, .12); background: transparent; color: inherit; cursor: pointer; }
button:hover { border-color: #ff2d20; }
</style>
```

**E'tibor bering:**

- `count.value` o'zgarganda faqat `<output>` matni va uning klassi yangilanadi — butun komponent qayta chizilmaydi.
- `select` dan kelgan qiymat matn; `:value="1"` raqam berganligi uchun `step.value` raqam bo'lib qoladi.
- Fokus blok ichida bo'lsa, ↑/↓ tugmalari ishlaydi (`on:keydown.up`).
