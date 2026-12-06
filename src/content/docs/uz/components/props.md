---
title: Props
description: Komponentga ma'lumot uzatish — defineProps, default qiymatlar, tiplar, reaktivlik va bir tomonlama oqim.
---

Props — ota komponentdan bolaga uzatiladigan qiymatlar. Ular **faqat o'qish uchun**: bola ularni o'zgartirmaydi, o'zgarish kerak bo'lsa [hodisa](/docs/components/events) chiqaradi.

## E'lon qilish

```axl title="src/components/UserCard.axl"
<script>
const props = defineProps({ name: '', role: 'user', avatar: undefined, online: false })
</script>

<template>
  <div class="card" class:online="props.online">
    <img :src="props.avatar ?? '/avatar.png'" :alt="props.name" width="40" height="40" />
    <div>
      <strong>{{ props.name }}</strong>
      <small>{{ props.role }}</small>
    </div>
  </div>
</template>
```

`defineProps({ … })` ga berilgan obyekt — **default qiymatlar**. Default'i bo'lmagan prop uchun `undefined` yozing: shunda Axelon uni prop deb biladi va [ortiqcha atribut](/docs/components/attrs) deb hisoblamaydi.

## Uzatish

```axl
<script>
import { state } from '@axelon/core'
import UserCard from '../components/UserCard.axl'
const user = state({ name: 'Ada', role: 'admin', online: true })
</script>

<template>
  <!-- statik matn -->
  <UserCard name="Grace" />
  <!-- ifoda -->
  <UserCard :name="user.value.name" :role="user.value.role" :online="user.value.online" />
  <!-- obyektdagi hamma maydonni yoyish -->
  <UserCard :name="user.value.name" :online="true" />
</template>
```

| Yozuv | Bolaga keladi |
|---|---|
| `name="Ada"` | `'Ada'` (har doim matn) |
| `:count="3"` | `3` (raqam) |
| `:online="true"` | `true` |
| `:user="user.value"` | obyekt (havola) |
| `:name` | `name` o'zgaruvchisining qiymati (qisqartma) |
| yozilmasa | default qiymat |

## Reaktivlik

`props.name` har doim **joriy** qiymatni beradi: ota o'zgartirsa, bolada ham yangilanadi. Shuning uchun `props` ni destrukturlamang:

```axl warn
<script>
const { name } = defineProps({ name: '' })
</script>

<template><p>{{ name }}</p></template>
```

Bu reaktivlikni yo'qotadi: `name` birinchi qiymatda qotib qoladi. Kompilyator ogohlantirish beradi — **`AXL2204`** *Destructured props lose reactivity*. To'g'ri yo'l: `props.name` yoki `computed(() => props.name.toUpperCase())`.

## Props'dan hisoblash

```axl
<script>
import { computed } from '@axelon/core'
const props = defineProps({ price: 0, qty: 1, currency: "so'm" })
const total = computed(() => (props.price * props.qty).toLocaleString('en-US'))
</script>

<template>
  <p>{{ total.value }} {{ props.currency }}</p>
</template>
```

## Mahalliy nusxa

Prop'ni boshlang'ich qiymat sifatida olib, keyin mustaqil o'zgartirish kerak bo'lsa — `state` ga ko'chiring:

```axl
<script>
import { state } from '@axelon/core'
const props = defineProps({ initial: 0 })
const count = state(props.initial)
function inc() { count.value += 1 }
</script>

<template>
  <button on:click="inc">{{ count.value }}</button>
</template>
```

## TypeScript

TypeScript loyihada tiplarni generic bilan yozing — tahrirlagichda avtomatik to'ldirish va tekshiruv ishlaydi:

```axl
<script lang="ts">
const props = defineProps<{ name: string; role?: 'admin' | 'user'; size?: number }>({ role: 'user', size: 40 })
</script>

<template><p>{{ props.name }} — {{ props.role }}</p></template>
```

## Sahifa props'i

Sahifalar (`page.axl`) ikkita maxsus prop oladi: `data` — [`load()`](/docs/data/load) natijasi va `params` — URL parametrlari.

```axl
<script>
const props = defineProps({ data: undefined, params: undefined })
</script>

<template>
  <h1>{{ props.data.title }}</h1>
  <p>ID: {{ props.params.id }}</p>
</template>
```
