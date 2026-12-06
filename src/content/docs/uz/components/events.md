---
title: Komponent hodisalari
description: defineEmits va emit — boladan otaga xabar yuborish, qiymat uzatish, update:value va bind.
---

Props otadan bolaga boradi. Teskari yo'nalish — **hodisalar**: bola `emit('nom', qiymat)` chaqiradi, ota esa `on:nom` bilan tinglaydi.

```axl title="src/components/Rating.axl"
<script>
const props = defineProps({ value: 0, max: 5 })
const emit = defineEmits()
const stars = Array.from({ length: 5 }, (_, i) => i + 1)
function pick(n) { emit('change', n) }
</script>

<template>
  <div class="rating" role="radiogroup">
    <for each="n in stars" key="n">
      <button type="button" class:on="n <= props.value" :aria-label="n + ' yulduz'" on:click="pick(n)">★</button>
    </for>
  </div>
</template>
```

```axl title="src/routes/page.axl"
<script>
import { state } from '@axelon/core'
import Rating from '../components/Rating.axl'
const score = state(3)
function setScore(n) { score.value = n }
</script>

<template>
  <Rating :value="score.value" on:change="setScore" />
  <p>Baho: {{ score.value }}</p>
</template>
```

- `on:change="setScore"` — handler'ga **emit qilingan qiymat** beriladi (DOM hodisasi emas).
- Chaqiruv shaklida qiymat `$event` nomi bilan keladi: `on:change="save(item.id, $event)"`.

## Bir nechta qiymat

`emit` ga bitta obyekt bering — ota uchun qulay:

```axl
<script>
const emit = defineEmits()
function submit(e) {
  const form = new FormData(e.currentTarget)
  emit('submit', { email: form.get('email'), remember: form.get('remember') === 'on' })
}
</script>

<template>
  <form on:submit.prevent="submit">
    <input name="email" type="email" required />
    <label><input name="remember" type="checkbox" /> Eslab qolish</label>
    <button>Kirish</button>
  </form>
</template>
```

## Nomlash

| Yaxshi | Nima uchun |
|---|---|
| `change`, `select`, `close`, `submit` | Fe'l, qisqa |
| `update:value` | `bind:value` bilan ishlaydi |
| `item-click` | Bir nechta so'z — chiziqcha bilan |

## bind:value bilan

Komponentda `bind:value="x.value"` — bu `:value` + `on:update:value`. Bola `emit('update:value', yangi)` chaqiradi:

```axl title="src/components/Toggle.axl"
<script>
const props = defineProps({ value: false, label: '' })
const emit = defineEmits()
function flip() { emit('update:value', !props.value) }
</script>

<template>
  <button type="button" role="switch" :aria-checked="props.value" class:on="props.value" on:click="flip">{{ props.label }}</button>
</template>
```

```axl
<script>
import { state } from '@axelon/core'
import Toggle from '../components/Toggle.axl'
const dark = state(false)
</script>

<template>
  <Toggle bind:value="dark.value" label="Qorong'i mavzu" />
</template>
```

## TypeScript

```axl
<script lang="ts">
const emit = defineEmits<{ change: [number]; close: [] }>()
emit('change', 4)
</script>

<template><span></span></template>
```

## Hodisa yoki callback prop

Funksiyani prop sifatida berish ham ishlaydi (`:onPick="fn"`), lekin hodisalar odatiyroq: ular template'da `on:` bilan bir xil o'qiladi va bola otaning funksiyasiga bog'lanib qolmaydi.
